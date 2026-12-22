@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo  先確認「啟動.bat」已經開著（localhost:3220 可以玩）。
echo  等一下會出現一行 https://xxxx.trycloudflare.com
echo  把那個網址傳給同學，大家用手機或電腦打開就能玩。
echo  這個視窗和「啟動.bat」都不能關；關掉後網址就失效，下次重開網址會不一樣。
echo.
cloudflared tunnel --no-autoupdate --url http://localhost:3220
pause
