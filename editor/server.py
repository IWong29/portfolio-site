#!/usr/bin/env python3
"""The portfolio editor's server for the Raspberry Pi. Does the same job as serve.ps1 does on the laptop.

Listens on this machine only. `tailscale serve` puts it on the private Tailscale network over https:
    python3 editor/server.py --host pi4b.<tailnet>.ts.net [--port 8080]
Only Python's standard library is needed.
"""
import argparse, datetime, gzip, hashlib, json, os, re, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent
BACKUPS, REVIEWED = ROOT / "editor/backups", ROOT / "editor/reviewed.json"
CODE = ["index.html", "app.js", "styles.css", "theme.js", "editor/edit.js", "editor/edit.css"]
TYPES = {".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json",
         ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".gif": "image/gif", ".webp": "image/webp", ".svg": "image/svg+xml",
         ".mov": "video/mp4", ".mp4": "video/mp4", ".pdf": "application/pdf"}
ASSET = re.compile(r"assets/(?:[\w-][\w.-]*/)*[\w-][\w.-]*\.(?:jpe?g|png|gif|webp|svg|mov|mp4|pdf)", re.I)
LAPTOP = "http://localhost:8080"  # the laptop's editor syncs with this one from its browser
MAX_BODY = 100 * 1024 * 1024
lock = threading.Lock()
hashes = {}


def write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    with open(tmp, "wb") as f:
        f.write(data); f.flush(); os.fsync(f.fileno())
    os.replace(tmp, path)  # a power cut leaves the old file or the new one, never half of one


def sha(path):
    st = path.stat(); key = (st.st_mtime_ns, st.st_size)
    if hashes.get(path, (None,))[0] != key:
        hashes[path] = (key, hashlib.sha256(path.read_bytes()).hexdigest())
    return hashes[path][1]


def allowed(rel):
    return rel in CODE or bool(ASSET.fullmatch(rel))


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    timeout = 60

    def log_message(self, *a): pass

    def reply(self, body=b"", code=200, ctype="text/plain; charset=utf-8", **headers):
        if isinstance(body, str): body = body.encode()
        if code == 200 and len(body) > 1000 and "gzip" in self.headers.get("Accept-Encoding", "") and re.match(r"text/|application/json|image/svg", ctype):
            body = gzip.compress(body, 5); headers["Content_Encoding"] = "gzip"; headers["Vary"] = "Origin, Accept-Encoding"
        self.send_response(code)
        self.send_header("Content-Type", ctype); self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", headers.pop("cache", "no-store")); self.send_header("X-Content-Type-Options", "nosniff")
        if self.headers.get("Origin") == LAPTOP:
            self.send_header("Access-Control-Allow-Origin", LAPTOP)
        for k, v in headers.items(): self.send_header(k.replace("_", "-"), v)
        self.end_headers()
        if self.command != "HEAD": self.wfile.write(body)

    def host_ok(self):
        # Refuse requests that reached this server under any other name.
        if self.headers.get("Host", "").split(":")[0].lower() in HOSTS: return True
        self.close_connection = True; self.reply("Not allowed", 403); return False

    def do_OPTIONS(self):
        if self.host_ok():
            self.reply(b"", 204, Access_Control_Allow_Methods="GET, POST", Access_Control_Allow_Headers="X-Portfolio-Edit, X-Base-Sha, Content-Type", Access_Control_Allow_Private_Network="true", Access_Control_Max_Age="600")

    def do_HEAD(self): self.do_GET()

    def do_GET(self):
        if not self.host_ok(): return
        rel = unquote(urlsplit(self.path).path).lstrip("/") or "index.html"
        if rel == "__edit/info": return self.reply('{"role":"pi"}', ctype=TYPES[".json"])
        if rel == "__edit/reviewed": return self.reply(REVIEWED.read_bytes() if REVIEWED.exists() else b"{}", ctype=TYPES[".json"])
        if rel == "__edit/images":
            pics = [p for p in (ROOT / "assets/img").iterdir() if ASSET.fullmatch("assets/img/" + p.name)]
            return self.reply(json.dumps([p.name for p in sorted(pics, key=lambda p: -p.stat().st_mtime)]), ctype=TYPES[".json"])
        if rel == "__edit/manifest":
            found = [ROOT / c for c in CODE] + list((ROOT / "assets").rglob("*"))
            names = {p.relative_to(ROOT).as_posix(): p for p in found if p.is_file()}
            return self.reply(json.dumps({n: sha(p) for n, p in names.items() if allowed(n)}), ctype=TYPES[".json"])
        path = ROOT / rel
        if not (allowed(rel) or rel == "data.js") or not path.is_file(): return self.reply("Not found", 404)
        ctype = TYPES[path.suffix.lower()]
        if rel == "index.html":
            extra = '  <link rel="stylesheet" href="editor/edit.css" />\n  <script src="editor/edit.js"></script>\n</body>'
            return self.reply(path.read_text("utf-8").replace("</body>", extra), ctype=ctype)
        # Pictures: show the stored copy right away and check for a newer one in the background.
        cache, tag = "max-age=600, stale-while-revalidate=2592000", f'"{sha(path)[:20]}"'
        if not rel.startswith("assets/"): cache = "no-cache"
        if self.headers.get("If-None-Match") == tag: return self.reply(b"", 304, ctype, cache=cache, ETag=tag)
        m = re.fullmatch(r"bytes=(\d+)-(\d*)", self.headers.get("Range", ""))
        size = path.stat().st_size
        if m and int(m[1]) < size:  # video, 1 MB at a time
            a = int(m[1]); b = min(a + 2**20, size) - 1
            if m[2]: b = min(b, int(m[2]))
            if b >= a:
                with open(path, "rb") as f: f.seek(a); part = f.read(b - a + 1)
                return self.reply(part, 206, ctype, cache=cache, ETag=tag, Vary="Origin", Content_Range=f"bytes {a}-{b}/{size}")
        self.reply(path.read_bytes(), ctype=ctype, cache=cache, ETag=tag, Vary="Origin")

    def do_POST(self):
        if not self.host_ok(): return
        n = int(self.headers.get("Content-Length") or 0)
        # Only the editor itself may write, never another website open in the same browser.
        if self.headers.get("Origin") not in ORIGINS or self.headers.get("X-Portfolio-Edit") != "1" or n > MAX_BODY:
            self.close_connection = True; return self.reply("Not allowed", 403)
        body = self.rfile.read(n)
        if len(body) != n: self.close_connection = True; return
        url = urlsplit(self.path); q = {k: v[0] for k, v in parse_qs(url.query).items()}
        with lock:
            try: self.edit(url.path, q, body)
            except OSError as e: self.reply(f"Couldn't write the file: {e}", 500)

    def edit(self, action, q, body):
        data = ROOT / "data.js"
        if action == "/__edit/save":
            if b"window.PROFILE = " not in body or b"window.PROJECTS = " not in body: return self.reply("That does not look like data.js", 400)
            old = data.read_bytes()
            if hashlib.sha256(old).hexdigest() != self.headers.get("X-Base-Sha"): return self.reply("data.js changed on disk", 409)
            name = datetime.datetime.now().strftime("data-%Y%m%d-%H%M%S-%f")[:-3] + ".js"
            write(BACKUPS / name, old); write(data, body)
            for p in sorted(BACKUPS.glob("data-*.js"))[:-100]: p.unlink()
            return self.reply(name)
        if action == "/__edit/image":
            raw = Path(q.get("name", "")); ext = raw.suffix.lower()
            if ext not in (".jpg", ".png", ".gif", ".webp", ".svg") or not body: return self.reply("Unsupported image type", 400)
            stem = re.sub(r"[^a-z0-9]+", "-", raw.stem.lower()).strip("-")[:70].strip("-") or "photo"
            rel, i = f"assets/img/{stem}{ext}", 2
            while (ROOT / rel).exists() and (ROOT / rel).read_bytes() != body: rel = f"assets/img/{stem}-{i}{ext}"; i += 1
            if not (ROOT / rel).exists(): write(ROOT / rel, body)
            return self.reply(rel)
        if action == "/__edit/file":  # the laptop sending page code or pictures
            rel = q.get("path", "")
            if not allowed(rel) or not body: return self.reply("Not allowed", 403)
            write(ROOT / rel, body); return self.reply("ok")
        if action == "/__edit/reviewed":
            json.loads(body); write(REVIEWED, body); return self.reply("ok")
        self.reply("Not found", 404)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--host", action="append", default=[], help="the ts.net name this is opened with")
    ap.add_argument("--port", type=int, default=8080)
    args = ap.parse_args()
    HOSTS = {h.lower() for h in args.host} | {"localhost", "127.0.0.1"}
    ORIGINS = {f"https://{h.lower()}{p}" for h in args.host for p in ("", ":8443")} | {LAPTOP, f"http://localhost:{args.port}"}
    print(f"Serving {ROOT} on port {args.port}", flush=True)
    ThreadingHTTPServer(("127.0.0.1", args.port), Handler).serve_forever()
