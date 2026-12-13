// Site palette: every color is derived from the brand hex below (Dusty Teal).
// Optional `bg`, `text` and `tag` pin those colors exactly instead of deriving them.
(() => {
  const THEMES = [
    { name: "Dusty Teal", hex: "#457B86" },
  ];
  const KEY = "portfolio-theme";

  /* ---- color math ---- */
  const hexToRgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const rgbToHex = (r, g, b) => "#" + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
  function rgbToHsl([r, g, b]) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    if (mx === mn) return [0, 0, l * 100];
    const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s * 100, l * 100];
  }
  function hslToRgb(h, s, l) {
    s /= 100; l /= 100;
    const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [f(0) * 255, f(8) * 255, f(4) * 255];
  }
  const hsl = (h, s, l) => rgbToHex(...hslToRgb(h, s, l));
  const mix = (a, b, t) => rgbToHex(...a.map((v, i) => v + (b[i] - v) * t));
  const lum = (rgb) => { const c = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

  function apply(t) {
    let rgb = hexToRgb(t.hex);
    let [h, s, l] = rgbToHsl(rgb);
    // near-black brands would vanish against the dark background: lift the fill so buttons stay visible
    if (l < 12) { l = 24; rgb = hslToRgb(h, s, l).map(Math.round); }

    // Background ramp: from the given bg, or a near-black tinted toward the brand hue.
    let bh = h, bs = Math.min(s, 40) * 0.45, bl = 4.5;
    if (t.bg) [bh, bs, bl] = rgbToHsl(hexToRgb(t.bg));
    const bg = t.bg ? hexToRgb(t.bg) : hslToRgb(bh, bs, bl);

    // Accent for text on dark: use the brand itself if it reads well enough, else lighten it.
    let accent = rgb, al = l;
    if (!(t.bg && contrast(rgb, bg) >= 4.5)) {
      al = Math.max(l, 55); accent = hslToRgb(h, Math.min(s, 75), al);
      while (contrast(accent, bg) < 6 && al < 85) accent = hslToRgb(h, Math.min(s, 75), (al += 2));
    }
    const text = t.text ? hexToRgb(t.text) : hslToRgb(h, 12, 92.5);
    const ink = contrast(rgb, [255, 255, 255]) >= 4.5 ? "#ffffff" : rgbToHex(...bg);

    const v = {
      "--brand": rgbToHex(...rgb),
      "--brand-hover": hsl(h, s, l < 50 ? l + 6 : l - 6),
      "--brand-rgb": rgb.join(", "),
      "--accent": rgbToHex(...accent),
      "--accent-rgb": accent.map(Math.round).join(", "),
      "--accent-2": hsl(h, Math.min(s, 70), Math.min(Math.max(al, 55) + 14, 88)),
      "--accent-ink": ink,
      "--bg": rgbToHex(...bg),
      "--bg-rgb": bg.map(Math.round).join(", "),
      "--bg-2": hsl(bh, bs, bl + 2.5),
      "--card": hsl(bh, bs, bl + 4),
      "--card-2": hsl(bh, bs, bl + 6.5),
      "--line": hsl(bh, bs, bl + 11.5),
      "--hover-line": hsl(bh, bs + 6, bl + 20),
      "--text": rgbToHex(...text),
      "--muted": mix(text, bg, 0.36),
      "--tag-bg": "", "--tag-line": "", "--tag-text": "",
    };
    if (t.tag) {
      const tg = hexToRgb(t.tag), [th, ts, tl] = rgbToHsl(tg);
      Object.assign(v, {
        "--tag-bg": mix(tg, bg, 0.35),
        "--tag-line": t.tag,
        "--tag-text": hsl(th, Math.min(ts + 10, 40), 74),
        "--hover-line": hsl(th, ts, tl + 12),
      });
    }
    const root = document.documentElement.style;
    for (const k in v) v[k] ? root.setProperty(k, v[k]) : root.removeProperty(k);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", v["--bg"]);
  }

  try { localStorage.removeItem(KEY); } catch {}
  apply(THEMES[0]); // runs in <head>, before paint
})();
