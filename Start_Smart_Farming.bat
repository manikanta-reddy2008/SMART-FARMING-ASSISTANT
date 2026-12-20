@echo off
title Smart Farming Nexus Launcher

cd /d "%~dp0"

echo Starting Smart Farming Nexus...

start "Smart Farming Nexus Server" cmd /k "cd /d "%~dp0" && py -m http.server 8000"

timeout /t 3 /nobreak >nul

start "" http://localhost:8000/index.html

exit