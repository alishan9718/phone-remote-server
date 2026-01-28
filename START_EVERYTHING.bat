@echo off
echo ========================================
echo    Starting Server + Tunnel
echo ========================================
echo.

REM Kill old processes
echo [0/3] Cleaning up old processes...
taskkill /F /IM node.exe /FI "WINDOWTITLE eq Phone Remote Server*" 2>nul
taskkill /F /IM cloudflared.exe 2>nul
timeout /t 2 /nobreak >nul

REM Start server
echo [1/3] Starting server...
start "Phone Remote Server" cmd /k "cd /d C:\apk\server && echo 📡 Server Starting... && npm start"

REM Wait for server to start
echo [2/3] Waiting for server to start...
timeout /t 8 /nobreak >nul

REM Start tunnel
echo [3/3] Starting Cloudflare Tunnel...
echo.
echo ⚠️  IMPORTANT: Tunnel window me jo URL dikhega, wo copy karo!
echo ⚠️  Example: https://xxxx-xxxx-xxxx.trycloudflare.com
echo.
start "Cloudflare Tunnel" cmd /k "cd /d C:\apk\server && echo 🔗 Tunnel Starting... && echo. && echo ⚠️  IMPORTANT: Tunnel window me jo URL dikhega, wo copy karo! && echo. && .\cloudflared tunnel --url http://localhost:3000"

echo.
echo ✅ Server aur Tunnel start ho gaye!
echo.
echo 📋 Ab ye karo:
echo    1. Server window check karo - "Server Started" dikhna chahiye
echo    2. Tunnel window check karo - URL dikhna chahiye
echo    3. Tunnel URL copy karo
echo    4. Browser me URL open karo - Dashboard dikhega!
echo.
echo 🌐 Dashboard URL: Tunnel window me jo URL dikhega, wo browser me open karo
echo.
pause

