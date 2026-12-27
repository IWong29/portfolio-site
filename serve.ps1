# Tiny static file server for local preview:  powershell -File serve.ps1  ->  http://localhost:8080
param([int]$Port = 8080)
$root = $PSScriptRoot
$types = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css'; '.js'='text/javascript'; '.jpg'='image/jpeg'; '.png'='image/png'; '.webp'='image/webp'; '.mov'='video/mp4'; '.svg'='image/svg+xml'; '.pdf'='application/pdf' }
$l = New-Object Net.HttpListener; $l.Prefixes.Add("http://localhost:$Port/"); $l.Start()
Write-Host "Serving $root at http://localhost:$Port"
while ($l.IsListening) {
  $ctx = $l.GetContext(); $res = $ctx.Response
  try {
    $p = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/')); if (-not $p) { $p = 'index.html' }
    $f = [IO.Path]::GetFullPath((Join-Path $root $p))
    if ($f.StartsWith($root) -and (Test-Path $f -PathType Leaf)) {
      $res.ContentType = $types[[IO.Path]::GetExtension($f).ToLower()]
      $fs = [IO.File]::OpenRead($f); $res.ContentLength64 = $fs.Length; $fs.CopyTo($res.OutputStream); $fs.Close()
    } else { $res.StatusCode = 404 }
  } catch {} finally { try { $res.Close() } catch {} }
}
