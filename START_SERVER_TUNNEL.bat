@echo off
echo ========================================
echo    Starting Server + Tunnel
echo ========================================
echo.

REM Start server
echo [1/2] Starting server...
start "Phone Remote Server" cmd /k "cd /d C:\apk\server && npm start"

REM Wait for server to start
timeout /t 5 /nobreak >nul

REM Start tunnel
echo [2/2] Starting Cloudflare Tunnel...
echo.
echo ⚠️  IMPORTANT: Tunnel window me jo URL dikhega, wo copy karo!
echo ⚠️  Example: https://xxxx-xxxx-xxxx.trycloudflare.com
echo.
start "Cloudflare Tunnel" cmd /k "cd /d C:\apk\server && .\cloudflared tunnel --url http://localhost:3000"

echo.
echo ✅ Server aur Tunnel start ho gaye!
echo.
echo Ab tunnel window me URL check karo aur copy karo.
echo Phir SET_TUNNEL_URL.bat chalao aur URL paste karo.
echo.
pause

