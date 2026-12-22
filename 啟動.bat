@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist "node_modules\@anthropic-ai\sdk" call npm install
start "" cmd /c "timeout /t 2 >nul & start http://localhost:3220"
node server.js
pause
