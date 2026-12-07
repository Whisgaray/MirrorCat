$ErrorActionPreference = "Stop"

$projectRoot = "C:\Users\GarayW\Desktop\gato\GatoVOID"
$electronDist = "$projectRoot\node_modules\electron\dist"
$outDir = "$projectRoot\dist\MirrorCat"
$appResDir = "$outDir\resources\app"

Write-Host "1. Cleaning previous build directory..."
if (Test-Path $outDir) {
  Remove-Item -Recurse -Force $outDir
}
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

Write-Host "2. Copying Electron Windows runtime..."
Copy-Item -Path "$electronDist\*" -Destination $outDir -Recurse -Force

# Remove default_app.asar so Electron boots directly into resources\app (with app.isPackaged = true)
if (Test-Path "$outDir\resources\default_app.asar") {
  Remove-Item -Force "$outDir\resources\default_app.asar"
}

# Rename electron.exe to MirrorCat.exe
Move-Item -Path "$outDir\electron.exe" -Destination "$outDir\MirrorCat.exe" -Force

Write-Host "3. Copying MirrorCat application files into resources\app..."
New-Item -ItemType Directory -Force -Path $appResDir | Out-Null
Copy-Item -Path "$projectRoot\package.json" -Destination "$appResDir\package.json" -Force
Copy-Item -Path "$projectRoot\main.js"      -Destination "$appResDir\main.js" -Force
Copy-Item -Path "$projectRoot\preload.js"   -Destination "$appResDir\preload.js" -Force
Copy-Item -Path "$projectRoot\src" -Destination "$appResDir\src" -Recurse -Force
Copy-Item -Path "$projectRoot\src\assets\app-icon.ico" -Destination "$outDir\MirrorCat.ico" -Force
Copy-Item -Path "$projectRoot\src\assets\app-icon.ico" -Destination "$outDir\MirrorCat-v2.ico" -Force

# Copy only runtime native dependencies (uiohook-napi and node-gyp-build)
$nmOut = "$appResDir\node_modules"
New-Item -ItemType Directory -Force -Path $nmOut | Out-Null
foreach ($dep in @("uiohook-napi", "node-gyp-build")) {
  if (Test-Path "$projectRoot\node_modules\$dep") {
    Copy-Item -Path "$projectRoot\node_modules\$dep" -Destination "$nmOut\$dep" -Recurse -Force
  }
}

Write-Host "4. Creating one-click Windows Installer (Instalar-MirrorCat.bat)..."
$installerBat = @"
@echo off
chcp 65001 >nul
title Instalador de MirrorCat
echo ===================================================
echo            Instalando MirrorCat...
echo ===================================================
set "SRC_DIR=%~dp0MirrorCat"
set "DEST_DIR=%LOCALAPPDATA%\Programs\MirrorCat"

if not exist "%SRC_DIR%\MirrorCat.exe" (
  set "SRC_DIR=%~dp0"
)

echo Copiando archivos a "%DEST_DIR%"...
if not exist "%DEST_DIR%" mkdir "%DEST_DIR%"
xcopy "%SRC_DIR%\*" "%DEST_DIR%\" /E /I /Y /Q >nul

echo Creando accesos directos en el Escritorio y Menu Inicio...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "`$ws = New-Object -ComObject WScript.Shell; ^
   `$desk = [Environment]::GetFolderPath('Desktop'); ^
   `$start = [Environment]::GetFolderPath('Programs'); ^
   foreach (`$dir in @(`$desk, `$start)) { ^
     `$lnk = `$ws.CreateShortcut(\"`$dir\MirrorCat.lnk\"); ^
     `$lnk.TargetPath = \"$DEST_DIR\MirrorCat.exe\"; ^
     `$lnk.WorkingDirectory = \"$DEST_DIR\"; ^
     `$lnk.IconLocation = \"$DEST_DIR\MirrorCat-v2.ico,0\"; ^
     `$lnk.Description = \"MirrorCat - Companero 3D de escritorio\"; ^
     `$lnk.Save(); ^
   }"

echo Iniciando MirrorCat...
ie4uinit.exe -show >nul 2>&1
start "" "%DEST_DIR%\MirrorCat.exe"
echo.
echo Instalacion completada con exito! Ya puedes abrir MirrorCat desde tu Escritorio.
timeout /t 3 >nul
"@
Set-Content -Path "$projectRoot\dist\Instalar-MirrorCat.bat" -Value $installerBat -Encoding UTF8

Write-Host "5. Creating shortcuts with the new MirrorCat icon..."
$ws = New-Object -ComObject WScript.Shell
$shortcutTargets = @(
  "$projectRoot\dist\MirrorCat (Acceso directo).lnk",
  "C:\Users\GarayW\Desktop\gato\MirrorCat.lnk"
)
foreach ($lnkPath in $shortcutTargets) {
  try {
    $lnk = $ws.CreateShortcut($lnkPath)
    $lnk.TargetPath = "$outDir\MirrorCat.exe"
    $lnk.WorkingDirectory = $outDir
    $lnk.IconLocation = "$outDir\MirrorCat.ico,0"
    $lnk.Description = "MirrorCat - Tu gato 3D de escritorio"
    $lnk.Save()
  } catch {}
}
try {
  $desktopDir = [Environment]::GetFolderPath("Desktop")
  $deskLnk = $ws.CreateShortcut("$desktopDir\MirrorCat.lnk")
  $deskLnk.TargetPath = "$outDir\MirrorCat.exe"
  $deskLnk.WorkingDirectory = $outDir
  $deskLnk.IconLocation = "$outDir\MirrorCat.ico,0"
  $deskLnk.Description = "MirrorCat - Tu gato 3D de escritorio"
  $deskLnk.Save()
} catch {}

Write-Host "Build complete! Executable: $outDir\MirrorCat.exe"
Write-Host "Installer: $projectRoot\dist\Instalar-MirrorCat.bat"
