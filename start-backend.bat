@echo off
cd /d "%~dp0"
node  --watch backend/server.js
pause
