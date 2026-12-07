@echo off
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;%APPDATA%\npm;%PATH%"
start "" "%~dp0node_modules\electron\dist\electron.exe" "%~dp0"
