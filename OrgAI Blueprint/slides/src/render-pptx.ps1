param(
  [Parameter(Mandatory=$true)][string]$Pptx,
  [Parameter(Mandatory=$true)][string]$OutDir,
  [int]$Width = 1920,
  [int]$Height = 1080
)

$ErrorActionPreference = 'Stop'
$pptxPath = (Resolve-Path $Pptx).Path
if (-not (Test-Path $OutDir)) { New-Item -ItemType Directory -Path $OutDir -Force | Out-Null }
$outPath = (Resolve-Path $OutDir).Path

$app = New-Object -ComObject PowerPoint.Application
try {
  $pres = $app.Presentations.Open($pptxPath, $true, $false, $false)
  try {
    $count = $pres.Slides.Count
    # Export 一次导出全部页为 PNG
    $pres.Export($outPath, 'PNG', $Width, $Height)
    $files = Get-ChildItem -Path $outPath -Filter '*.PNG' | Sort-Object Name
    "$count slides exported to $outPath" | Out-File -FilePath (Join-Path $outPath 'render.log') -Encoding utf8
    $files | ForEach-Object { $_.Name } | Out-File -FilePath (Join-Path $outPath 'render.log') -Append -Encoding utf8
  } finally {
    $pres.Close()
  }
} finally {
  $app.Quit()
  [System.Runtime.InteropServices.Marshal]::ReleaseComObject($app) | Out-Null
}
