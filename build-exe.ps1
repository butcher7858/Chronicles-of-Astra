# build-exe.ps1 - Compila Chronicles of Astra para Windows (.exe)
$ErrorActionPreference = "Stop"

Write-Host "1. Reconstruyendo index.html..." -ForegroundColor Cyan
powershell -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot "build.ps1")

if (-not (Test-Path (Join-Path $PSScriptRoot "node_modules\electron"))) {
  Write-Host "2. Instalando dependencias de escritorio (Electron)..." -ForegroundColor Yellow
  npm install
}

Write-Host "3. Generando ejecutable Windows (.exe)..." -ForegroundColor Cyan
npm run build:exe
Write-Host "Listo. Revisa la carpeta dist-desktop/ para obtener el .exe." -ForegroundColor Green
