# Tiny static file server for local preview:  powershell -File serve.ps1  ->  http://localhost:8080
# It also powers the local-only editor (editor/edit.js): it adds the editor to the page and handles saving.
# None of that exists on GitHub Pages, so visitors never see or load the editor.
param([int]$Port = 8080, [switch]$Open)
$root = $PSScriptRoot
$rootSep = $root.TrimEnd('\') + '\'
$origin = "http://localhost:$Port"
$utf8 = New-Object Text.UTF8Encoding($false)
$dataFile = Join-Path $root 'data.js'
$imgDir = Join-Path $root 'assets\img'
$backupDir = Join-Path $root 'editor\backups'
$reviewedFile = Join-Path $root 'editor\reviewed.json'
# Syncing with the editor on the Pi: peer.txt holds its address, sync-base.json what both had last time.
$peerFile = Join-Path $root 'editor\peer.txt'
$baseFile = Join-Path $root 'editor\sync-base.json'
$codeFiles = 'index.html', 'app.js', 'styles.css', 'theme.js', 'editor/edit.js', 'editor/edit.css'
$hashes = @{}
$types = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.json'='application/json'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'; '.png'='image/png'; '.gif'='image/gif'; '.webp'='image/webp'; '.mov'='video/mp4'; '.mp4'='video/mp4'; '.svg'='image/svg+xml'; '.pdf'='application/pdf' }

function Send-Bytes($res, [byte[]]$bytes, $type, $code = 200) {
  $res.StatusCode = $code; $res.ContentType = $type; $res.ContentLength64 = $bytes.Length
  $res.OutputStream.Write($bytes, 0, $bytes.Length)
}
function Send-Text($res, [string]$text, $code = 200, $type = 'text/plain; charset=utf-8') { Send-Bytes $res $utf8.GetBytes($text) $type $code }
function Get-Sha([byte[]]$bytes) {
  $s = [Security.Cryptography.SHA256]::Create()
  try { ([BitConverter]::ToString($s.ComputeHash($bytes)) -replace '-', '').ToLower() } finally { $s.Dispose() }
}
# OneDrive can hold a file for a moment while it syncs, so retry a few times.
function Write-File($path, [byte[]]$bytes) {
  for ($i = 0; ; $i++) {
    try { [IO.File]::WriteAllBytes($path, $bytes); return } catch { if ($i -ge 5) { throw }; Start-Sleep -Milliseconds 200 }
  }
}

function Invoke-Edit($req, $res, $action) {
  if ($req.HttpMethod -eq 'GET') {
    if ($action -eq 'images') {
      $names = @(Get-ChildItem $imgDir -File | Where-Object { $_.Extension -match '^\.(jpe?g|png|gif|webp|svg)$' } | Sort-Object LastWriteTime -Descending | ForEach-Object { $_.Name })
      Send-Text $res (ConvertTo-Json -InputObject $names -Compress) 200 'application/json'; return
    }
    if ($action -eq 'reviewed') {
      $t = '{}'; if (Test-Path $reviewedFile) { $t = [IO.File]::ReadAllText($reviewedFile) }
      Send-Text $res $t 200 'application/json'; return
    }
    if ($action -eq 'info') {
      $peer = ''; if (Test-Path $peerFile) { $peer = ([IO.File]::ReadAllText($peerFile)).Trim().TrimEnd('/') }
      Send-Text $res (ConvertTo-Json @{ role = 'laptop'; peer = $peer } -Compress) 200 'application/json'; return
    }
    if ($action -eq 'base') {
      $t = 'null'; if (Test-Path $baseFile) { $t = [IO.File]::ReadAllText($baseFile) }
      Send-Text $res $t 200 'application/json'; return
    }
    if ($action -eq 'manifest') {
      $out = @{}
      $all = @($codeFiles | ForEach-Object { Get-Item -LiteralPath (Join-Path $root $_) }) + @(Get-ChildItem (Join-Path $root 'assets') -Recurse -File)
      foreach ($i in $all) {
        $k = "$($i.FullName)|$($i.LastWriteTimeUtc.Ticks)|$($i.Length)"
        if (-not $hashes[$k]) { $hashes[$k] = Get-Sha ([IO.File]::ReadAllBytes($i.FullName)) }
        $out[$i.FullName.Substring($rootSep.Length).Replace('\', '/')] = $hashes[$k]
      }
      Send-Text $res (ConvertTo-Json $out -Compress) 200 'application/json'; return
    }
    Send-Text $res 'Not found' 404; return
  }
  # Only the page served from here may write. This stops other websites from posting to the local server.
  if ($req.HttpMethod -ne 'POST' -or $req.Headers['Origin'] -ne $origin -or $req.Headers['X-Portfolio-Edit'] -ne '1') { Send-Text $res 'Not allowed' 403; return }
  if ($req.ContentLength64 -gt 60MB) { Send-Text $res 'File is too large' 413; return }
  $ms = New-Object IO.MemoryStream; $req.InputStream.CopyTo($ms); $body = $ms.ToArray()

  switch ($action) {
    'save' {
      $text = $utf8.GetString($body)
      if ($text -notmatch 'window\.PROFILE = ' -or $text -notmatch 'window\.PROJECTS = ') { Send-Text $res 'That does not look like data.js' 400; return }
      $old = [IO.File]::ReadAllBytes($dataFile)
      if ((Get-Sha $old) -ne $req.Headers['X-Base-Sha']) { Send-Text $res 'data.js changed on disk' 409; return }
      [void](New-Item -ItemType Directory -Force $backupDir)
      $name = 'data-' + (Get-Date -Format 'yyyyMMdd-HHmmss-fff') + '.js'
      Write-File (Join-Path $backupDir $name) $old
      Write-File $dataFile $body
      # Keep the newest 100 backups
      Get-ChildItem $backupDir -Filter 'data-*.js' | Sort-Object Name -Descending | Select-Object -Skip 100 | Remove-Item -Force -Confirm:$false
      Send-Text $res $name
    }
    'image' {
      $raw = [string]$req.QueryString['name']
      $ext = [IO.Path]::GetExtension($raw).ToLower()
      if ($ext -notmatch '^\.(jpg|png|gif|webp|svg)$' -or $body.Length -eq 0) { Send-Text $res 'Unsupported image type' 400; return }
      $stem = ([IO.Path]::GetFileNameWithoutExtension($raw).ToLower() -replace '[^a-z0-9]+', '-').Trim('-')
      if (-not $stem) { $stem = 'photo' }
      if ($stem.Length -gt 60) { $stem = $stem.Substring(0, 60).Trim('-') }
      # Never overwrite an existing picture
      $file = "$stem$ext"; $n = 2
      while (Test-Path (Join-Path $imgDir $file)) { $file = "$stem-$n$ext"; $n++ }
      Write-File (Join-Path $imgDir $file) $body
      Send-Text $res "assets/img/$file"
    }
    'file' {
      # A picture added on the Pi. New files only: nothing on the laptop is ever overwritten this way.
      $rel = [string]$req.QueryString['path']
      if ($rel -notmatch '^assets/img/[\w-][\w.-]*\.(jpe?g|png|gif|webp|svg)$' -or $body.Length -eq 0) { Send-Text $res 'Not allowed' 403; return }
      $full = Join-Path $root $rel
      if (Test-Path -LiteralPath $full) { Send-Text $res 'Already there' 409; return }
      Write-File $full $body
      Send-Text $res 'ok'
    }
    'base' {
      Write-File $baseFile $body
      Send-Text $res 'ok'
    }
    'reviewed' {
      Write-File $reviewedFile $body
      Send-Text $res 'ok'
    }
    default { Send-Text $res 'Not found' 404 }
  }
}

$l = New-Object Net.HttpListener; $l.Prefixes.Add("$origin/")
try { $l.Start() } catch { if ($Open) { Start-Process "$origin/?edit" }; Write-Host "Port $Port is already in use. The site may already be running at $origin"; exit 1 }
Write-Host "Serving $root at $origin"
if ($Open) { Start-Process "$origin/?edit" }
while ($l.IsListening) {
  $ctx = $l.GetContext(); $res = $ctx.Response
  try {
    $res.Headers['Cache-Control'] = 'no-store'
    $p = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/')); if (-not $p) { $p = 'index.html' }
    if ($p.StartsWith('__edit/')) { Invoke-Edit $ctx.Request $res $p.Substring(7); continue }
    $f = [IO.Path]::GetFullPath((Join-Path $root $p))
    if ($f.StartsWith($rootSep) -and (Test-Path -LiteralPath $f -PathType Leaf)) {
      if ($p -eq 'index.html') {
        $html = [IO.File]::ReadAllText($f, $utf8)
        if (Test-Path (Join-Path $root 'editor\edit.js')) {
          $html = $html.Replace('</body>', "  <link rel=`"stylesheet`" href=`"editor/edit.css`" />`n  <script src=`"editor/edit.js`"></script>`n</body>")
        }
        Send-Text $res $html 200 $types['.html']
      } else {
        # Photos may be reused for a few minutes, so the editor can redraw the page without reloading them all.
        if ($p.StartsWith('assets/')) { $res.Headers['Cache-Control'] = 'max-age=600' }
        $res.ContentType = $types[[IO.Path]::GetExtension($f).ToLower()]
        $fs = [IO.File]::Open($f, 'Open', 'Read', 'ReadWrite'); try {
          # Video goes out 1 MB at a time. Otherwise a half-buffered video blocks every other request.
          if ($ctx.Request.Headers['Range'] -match '^bytes=(\d+)-(\d*)$' -and [long]$Matches[1] -lt $fs.Length) {
            $from = [long]$Matches[1]; $to = [Math]::Min($from + 1MB, $fs.Length) - 1
            if ($Matches[2]) { $to = [Math]::Min($to, [long]$Matches[2]) }
            $buf = New-Object byte[] ($to - $from + 1); $fs.Position = $from; $n = 0
            while ($n -lt $buf.Length -and ($r = $fs.Read($buf, $n, $buf.Length - $n)) -gt 0) { $n += $r }
            $res.Headers['Content-Range'] = "bytes $from-$to/$($fs.Length)"
            Send-Bytes $res $buf $res.ContentType 206
          } else { $res.ContentLength64 = $fs.Length; $fs.CopyTo($res.OutputStream) }
        } finally { $fs.Close() }

      }
    } else { $res.StatusCode = 404 }
  } catch {
    Write-Host "Error: $_"
    try { Send-Text $res "$_" 500 } catch {}
  } finally { try { $res.Close() } catch {} }
}
