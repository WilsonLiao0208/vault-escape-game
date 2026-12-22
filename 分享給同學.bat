@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 金庫大逃脫 分享給同學
echo.
echo  先確認「啟動.bat」已經開著（localhost:3220 可以玩）。
echo  如果簡報開著，請先關掉，等一下會自動把新網址和 QR 碼寫進簡報。
echo.
set "LOG=%TEMP%\vault_tunnel.log"
if exist "%LOG%" del "%LOG%"
start "金庫大逃脫 分享連結（不要關）" cloudflared tunnel --no-autoupdate --logfile "%LOG%" --url http://localhost:3220
python share_qr.py "%LOG%"
echo.
echo  「啟動.bat」和「分享連結（不要關）」兩個視窗都要一直開著；關掉後網址就失效，下次重開網址會不一樣。
pause
