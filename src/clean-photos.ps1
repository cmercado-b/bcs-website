# Paints out brand names and screen content in the stock photos (blueprint: no logos, no data on screens).
# Coordinates are in original pixels. Writes cleaned copies to site-ready names in src/img.
Add-Type -AssemblyName System.Drawing
$dir = Join-Path $PSScriptRoot 'img'
$enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | ? MimeType -eq 'image/jpeg'
$ep = New-Object System.Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 80L

function Clean($src, $dst, $shapes) {
  $bytes = [IO.File]::ReadAllBytes((Join-Path $dir $src))
  $ms = New-Object IO.MemoryStream (,$bytes)
  $img = [System.Drawing.Bitmap]::FromStream($ms)
  $orig = $img.Clone()
  $g = [System.Drawing.Graphics]::FromImage($img)
  $g.SmoothingMode = 'AntiAlias'
  foreach ($s in $shapes) {
    if ($s.from) {
      $sr = $s.from; $w = $sr[2] - $sr[0]; $h = $sr[3] - $sr[1]
      $dstR = New-Object System.Drawing.Rectangle ([int]$s.to[0]), ([int]$s.to[1]), $w, $h
      $srcR = New-Object System.Drawing.Rectangle ([int]$sr[0]), ([int]$sr[1]), $w, $h
      $g.DrawImage($orig, $dstR, $srcR, [System.Drawing.GraphicsUnit]::Pixel)
      continue
    }
    $pts = for ($k = 0; $k -lt $s.p.Count; $k += 2) { New-Object System.Drawing.PointF ([float]$s.p[$k]), ([float]$s.p[$k+1]) }
    $c = $s.c
    $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, $c[0], $c[1], $c[2]))
    $g.FillPolygon($brush, [System.Drawing.PointF[]]$pts)
  }
  $g.Dispose()
  $img.Save((Join-Path $dir $dst), $enc, $ep)
  $img.Dispose(); $ms.Dispose()
}
function Get-Rect($x1, $y1, $x2, $y2) { @($x1,$y1, $x2,$y1, $x2,$y2, $x1,$y2) }

# Card reader: blank the screen (brand on screen)
Clean 'ind-retail.jpg' 'p-retail.jpg' @(@{ p = @(796,356, 986,410, 944,556, 752,496); c = @(28,30,36) })
# PLC: remove brand and model text on the black front panel
Clean 'ind-manufacturing.png' 'p-manufacturing.jpg' @(@{ from = @(760,540,1036,594); to = @(760,450) }, @{ from = @(766,600,906,646); to = @(766,664) })
# Lab workstation: switch the screen off (UI text + brand on screen)
Clean 'ind-health-care.jpg' 'p-health-care.jpg' @(@{ p = @(250,138, 894,216, 894,868, 262,808); c = @(30,33,40) })
# Handheld scanner: brand on device and dock, demo sticker
Clean 'scanner.jpg' 'p-scanner.jpg' @(@{ p = (Get-Rect 818 772 912 806); c = @(32,33,36) }, @{ from = @(660,1730,722,1796); to = @(588,1730) }, @{ from = @(756,1696,876,1756); to = @(880,1696) })
Copy-Item (Join-Path $dir 'hero-servers.jpg') (Join-Path $dir 'p-technology.jpg') -Force
Copy-Item (Join-Path $dir 'ind-technology.jpg') (Join-Path $dir 'p-hero.jpg') -Force
Copy-Item (Join-Path $dir 'kits.jpg') (Join-Path $dir 'p-kits.jpg') -Force
Copy-Item (Join-Path $dir 'box-single.jpg') (Join-Path $dir 'p-box.jpg') -Force
'done'






