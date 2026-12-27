@echo off
rem Double-click to open the portfolio with the editor. Close this window when you're done.
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1" -Port 8080 -Open
if errorlevel 1 pause
