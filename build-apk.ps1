# build-apk.ps1 - Prepara y compila Chronicles of Astra para Android (.apk)
$ErrorActionPreference = "Stop"

Write-Host "1. Reconstruyendo index.html y preparando www/..." -ForegroundColor Cyan
powershell -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot "build.ps1")
$wwwDir = Join-Path $PSScriptRoot "www"
if (-not (Test-Path $wwwDir)) { New-Item -ItemType Directory -Path $wwwDir | Out-Null }
Copy-Item (Join-Path $PSScriptRoot "index.html") (Join-Path $wwwDir "index.html") -Force
Copy-Item (Join-Path $PSScriptRoot "config.js") (Join-Path $wwwDir "config.js") -Force

if (-not (Test-Path (Join-Path $PSScriptRoot "node_modules\@capacitor\core"))) {
  Write-Host "2. Instalando Capacitor..." -ForegroundColor Yellow
  npm install
}

if (-not (Test-Path (Join-Path $PSScriptRoot "android"))) {
  Write-Host "3. Creando proyecto Android con Capacitor..." -ForegroundColor Cyan
  npx cap add android
}

Write-Host "4. Sincronizando assets web con Android..." -ForegroundColor Cyan
npx cap sync android

$gradlew = Join-Path $PSScriptRoot "android\gradlew.bat"
if (Test-Path $gradlew) {
  Write-Host "5. Compilando APK de depuración con Gradle..." -ForegroundColor Cyan
  Push-Location (Join-Path $PSScriptRoot "android")
  try {
    & .\gradlew.bat assembleDebug
    Write-Host "APK generado en: android\app\build\outputs\apk\debug\app-debug.apk" -ForegroundColor Green
  } finally {
    Pop-Location
  }
} else {
  Write-Host "Proyecto Android sincronizado. Ábrelo con Android Studio: npx cap open android" -ForegroundColor Yellow
}
