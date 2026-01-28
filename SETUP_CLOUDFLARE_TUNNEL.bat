@echo off
echo ========================================
echo    Setup Cloudflare Named Tunnel
echo ========================================
echo.

REM Check if logged in
echo [1/4] Checking Cloudflare login...
.\cloudflared tunnel list >nul 2>&1
if errorlevel 1 (
    echo ❌ Not logged in. Logging in...
    .\cloudflared tunnel login
) else (
    echo ✅ Already logged in
)

echo.
echo [2/4] Creating named tunnel...
echo ⚠️  Tunnel name: phone-remote-server
.\cloudflared tunnel create phone-remote-server

echo.
echo [3/4] Starting server...
start "Phone Remote Server" cmd /k "cd /d C:\apk\server && npm start"

echo.
echo [4/4] Waiting for server to start...
timeout /t 5 /nobreak >nul

echo.
echo ✅ Starting named tunnel...
echo ⚠️  Persistent URL tunnel output me dikhega!
echo.
start "Cloudflare Named Tunnel" cmd /k "cd /d C:\apk\server && .\cloudflared tunnel run phone-remote-server"

echo.
echo ✅ Setup complete!
echo.
echo 📋 Next steps:
echo    1. Tunnel window me persistent URL copy karo
echo    2. mobile/services/SocketService.js me URL set karo
echo    3. web/src/App.jsx me URL set karo
echo    4. Dashboard rebuild karo aur Cloudflare Pages pe deploy karo
echo.
pause

