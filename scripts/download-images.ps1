#!/usr/bin/env pwsh
<#
.SYNOPSIS
  Downloads all Swadeshi hotel images from the WordPress media library
  into the correct public/ folder structure.

.NOTES
  Run from the project root:  .\scripts\download-images.ps1
  Images are real Swadeshi photos from web.agrelliebasta.it/swadeshi.
#>

$ErrorActionPreference = 'Continue'
$BASE = 'https://web.agrelliebasta.it/swadeshi/wp-content/uploads'
# Resolve absolute path to public/ regardless of $PSScriptRoot availability
$ROOT = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\public'))
if (-not $ROOT -or $ROOT -eq '..\public') {
  # Fallback: resolve relative to this script's actual location
  $ROOT = [System.IO.Path]::GetFullPath(
    [System.IO.Path]::Combine([System.IO.Path]::GetDirectoryName($MyInvocation.MyCommand.Path), '..', 'public')
  )
}
Write-Host "Saving images to: $ROOT"

$headers = @{
  'User-Agent' = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  'Referer'    = 'https://web.agrelliebasta.it/swadeshi/'
}

$downloads = @(
  # ── HERO SLIDES ─────────────────────────────────────────────────────────────
  # Aerial/coastal Porto Laconia by Roberto Pala (1920×1280)
  @{ s = "$BASE/2026/03/swadeshi-hotel-porto-laconia33.jpg";   d = "hero/slide-1.jpg" }
  # Wide coastal landscape, Gallura (1920×1280)
  @{ s = "$BASE/2026/03/swadeshi-hotel-porto-laconia25.jpg";   d = "hero/slide-2.jpg" }
  # Panoramic view, Porto Laconia (1920×1080)
  @{ s = "$BASE/2026/03/swadeshi-hotel-porto-laconia40.jpg";   d = "hero/slide-3.jpg" }
  # Mountain hotel exterior, Parc Hotel Posta (1200×700)
  @{ s = "$BASE/2026/01/hotel_posta9-tSa-1200X700.jpg";        d = "hero/slide-4.jpg" }

  # ── BRAND MOSAIC ────────────────────────────────────────────────────────────
  # Wide exterior Roberto Pala (1920×1280) — tall portrait crop
  @{ s = "$BASE/2026/03/swadeshi-hotel-porto-laconia37.jpg";   d = "brand/mosaic-1.jpg" }
  # Green Park Hotel interior suite
  @{ s = "$BASE/2026/01/swadeshi-greenpark-646.jpg";           d = "brand/mosaic-2.jpg" }
  # Parc Hotel Posta room
  @{ s = "$BASE/2026/01/swadeshi-posta-661.jpg";               d = "brand/mosaic-3.jpg" }

  # ── PROPOSALS ───────────────────────────────────────────────────────────────
  # Hotel exterior by the water (Roberto Pala)
  @{ s = "$BASE/2026/03/swadeshi-hotel-porto-laconia29.jpg";   d = "proposals/hotels.jpg" }
  # Parc Hotel Posta interior (spa/wellness feel)
  @{ s = "$BASE/2026/01/swadeshi-posta-657.jpg";               d = "proposals/wellness.jpg" }
  # Congress hall (NIKON D300 photo)
  @{ s = "$BASE/2026/03/swadeshi-eventi-page75.jpg";           d = "proposals/events.jpg" }

  # ── OG DEFAULT ──────────────────────────────────────────────────────────────
  # Beautiful Sardinia coastal wide shot (1920×1280)
  @{ s = "$BASE/2026/03/swadeshi-hotel-porto-laconia25.jpg";   d = "og-default.jpg" }

  # ── HOTEL: Green Park Hotel ─────────────────────────────────────────────────
  @{ s = "$BASE/2026/01/swadeshi-greenpark-646.jpg";           d = "hotels/green-park-hotel/cover.jpg" }
  @{ s = "$BASE/2026/01/708846576.jpg";                        d = "hotels/green-park-hotel/gallery-1.jpg" }
  @{ s = "$BASE/2026/01/7ca2a682-ffd7-42d4-ad7b-8dac249446f9.jpg"; d = "hotels/green-park-hotel/gallery-2.jpg" }
  # Coastal Porto Laconia — nearby similar landscape
  @{ s = "$BASE/2026/03/swadeshi-hotel-porto-laconia23.jpg";   d = "hotels/green-park-hotel/gallery-3.jpg" }

  # ── HOTEL: Sporting Hotel Tanca Manna ───────────────────────────────────────
  @{ s = "$BASE/2026/01/60795274ac061.jpg";                    d = "hotels/sporting-hotel-tanca-manna/cover.jpg" }
  @{ s = "$BASE/2026/01/60794d1387161.jpg";                    d = "hotels/sporting-hotel-tanca-manna/gallery-1.jpg" }
  @{ s = "$BASE/2026/01/60794eb4b7cfb.jpg";                    d = "hotels/sporting-hotel-tanca-manna/gallery-2.jpg" }
  @{ s = "$BASE/2026/01/5ea953c203d0f.jpg";                    d = "hotels/sporting-hotel-tanca-manna/gallery-3.jpg" }

  # ── HOTEL: Porto Laconia ─────────────────────────────────────────────────────
  @{ s = "$BASE/2026/03/swadeshi-hotel-porto-laconia33.jpg";   d = "hotels/porto-laconia/cover.jpg" }
  @{ s = "$BASE/2026/03/swadeshi-hotel-porto-laconia37.jpg";   d = "hotels/porto-laconia/gallery-1.jpg" }
  @{ s = "$BASE/2026/03/swadeshi-hotel-porto-laconia29.jpg";   d = "hotels/porto-laconia/gallery-2.jpg" }
  @{ s = "$BASE/2026/03/swadeshi-hotel-porto-laconia25.jpg";   d = "hotels/porto-laconia/gallery-3.jpg" }

  # ── HOTEL: Hotel Palazzo Caveja (Rimini) ─────────────────────────────────────
  @{ s = "$BASE/2026/01/swadeshi-Superior-Double-565.jpg";     d = "hotels/hotel-palazzo-caveja/cover.jpg" }
  @{ s = "$BASE/2026/01/608185dcbc140.jpg";                    d = "hotels/hotel-palazzo-caveja/gallery-1.jpg" }
  @{ s = "$BASE/2026/01/d1f543e8-3657-4df9-b153-eabcf691233e.jpg"; d = "hotels/hotel-palazzo-caveja/gallery-2.jpg" }
  @{ s = "$BASE/2026/01/c785337c-7803-43da-bb09-f86ffd8f1b76.jpg"; d = "hotels/hotel-palazzo-caveja/gallery-3.jpg" }
  @{ s = "$BASE/2026/01/72392cf0-fd6b-462c-8445-a0200c5fa364.jpg"; d = "hotels/hotel-palazzo-caveja/gallery-4.jpg" }

  # ── HOTEL: La Rondinaia in Eurocongressi Hotel (Lago di Garda) ───────────────
  @{ s = "$BASE/2026/01/5d0b7f28d17e1.jpg";                   d = "hotels/la-rondinaia-in-eurocongressi-hotel/cover.jpg" }
  @{ s = "$BASE/2026/01/swadeshi-Standard-rooms-214.jpg";     d = "hotels/la-rondinaia-in-eurocongressi-hotel/gallery-1.jpg" }
  @{ s = "$BASE/2026/01/fb273cb0-503c-4db9-b5b7-7a2d2271722c.jpg"; d = "hotels/la-rondinaia-in-eurocongressi-hotel/gallery-2.jpg" }
  @{ s = "$BASE/2026/01/49a4be12-f40c-44e0-be9c-a9b73610dbd1.jpg"; d = "hotels/la-rondinaia-in-eurocongressi-hotel/gallery-3.jpg" }
  @{ s = "$BASE/2026/01/5ea9837c843e4.jpg";                   d = "hotels/la-rondinaia-in-eurocongressi-hotel/gallery-4.jpg" }

  # ── HOTEL: Hotel Perla (montagna/sci) ────────────────────────────────────────
  @{ s = "$BASE/2026/01/swadeshi-Superior-Family-317.jpg";    d = "hotels/hotel-perla/cover.jpg" }
  @{ s = "$BASE/2026/01/swadeshi-Superior-Triple-576.jpg";    d = "hotels/hotel-perla/gallery-1.jpg" }
  @{ s = "$BASE/2026/01/swadeshi-small-pictures-rooms-225.jpg"; d = "hotels/hotel-perla/gallery-2.jpg" }
  @{ s = "$BASE/2026/01/swadeshi-Superior-Family-315.jpg";    d = "hotels/hotel-perla/gallery-3.jpg" }

  # ── HOTEL: Palace Pontedilegno Resort ────────────────────────────────────────
  @{ s = "$BASE/2026/01/cb6d6862-a4b2-463a-bedd-6155a324e55c-scaled.jpg"; d = "hotels/palace-pontedilegno-resort/cover.jpg" }
  @{ s = "$BASE/2026/01/5ea9837c843e4.jpg";                   d = "hotels/palace-pontedilegno-resort/gallery-1.jpg" }
  @{ s = "$BASE/2026/01/5ea983e3c5ff1.jpg";                   d = "hotels/palace-pontedilegno-resort/gallery-2.jpg" }
  @{ s = "$BASE/2026/01/5ea983ad6cad0.jpg";                   d = "hotels/palace-pontedilegno-resort/gallery-3.jpg" }

  # ── HOTEL: Parc Hotel Posta ──────────────────────────────────────────────────
  @{ s = "$BASE/2026/01/hotel_posta9-tSa-1200X700.jpg";       d = "hotels/parc-hotel-posta/cover.jpg" }
  @{ s = "$BASE/2026/01/swadeshi-posta-661.jpg";              d = "hotels/parc-hotel-posta/gallery-1.jpg" }
  @{ s = "$BASE/2026/01/swadeshi-posta-657.jpg";              d = "hotels/parc-hotel-posta/gallery-2.jpg" }
  @{ s = "$BASE/2026/01/b544215a-b7cf-47ad-a443-9751f2484f0e-scaled.jpg"; d = "hotels/parc-hotel-posta/gallery-3.jpg" }
  @{ s = "$BASE/2026/01/206e29a0-7d93-47d5-abeb-f19abf62b406.jpg"; d = "hotels/parc-hotel-posta/gallery-4.jpg" }

  # ── HOTEL: Sport Hotel Astoria ───────────────────────────────────────────────
  @{ s = "$BASE/2026/01/5ea9571b3665b.jpg";                   d = "hotels/sport-hotel-astoria/cover.jpg" }
  @{ s = "$BASE/2026/01/swadeshi-astoria-Monolocale-18.jpg";  d = "hotels/sport-hotel-astoria/gallery-1.jpg" }
  @{ s = "$BASE/2026/01/swadeshi-astoria-Bilo-4-posti-8.jpg"; d = "hotels/sport-hotel-astoria/gallery-2.jpg" }
  @{ s = "$BASE/2026/01/swadeshi-astoria-Bilo-5-posti-17.jpg"; d = "hotels/sport-hotel-astoria/gallery-3.jpg" }
  @{ s = "$BASE/2026/01/swadeshi-astoria-Bilo-6-posti-12.jpg"; d = "hotels/sport-hotel-astoria/gallery-4.jpg" }
)

$ok = 0; $fail = 0

foreach ($item in $downloads) {
  $dest = Join-Path $ROOT $item.d
  $dir  = Split-Path $dest -Parent

  if (-not (Test-Path $dir)) {
    New-Item -ItemType Directory -Path $dir -Force | Out-Null
  }

  try {
    Invoke-WebRequest -Uri $item.s -OutFile $dest -Headers $headers -UseBasicParsing -TimeoutSec 30
    Write-Host "  OK  $($item.d)" -ForegroundColor Green
    $ok++
  } catch {
    Write-Host "FAIL  $($item.d)  [$($_.Exception.Message)]" -ForegroundColor Red
    $fail++
  }
}

Write-Host ""
Write-Host "Done: $ok downloaded, $fail failed." -ForegroundColor Cyan
