@echo off
echo ========================================
echo    Get Current Tunnel URL
echo ========================================
echo.
echo Tunnel window me jo URL dikhega, wo yaha paste karo:
echo.
set /p TUNNEL_URL="Tunnel URL: "

if "%TUNNEL_URL%"=="" (
    echo.
    echo ❌ No URL provided!
    pause
    exit /b 1
)

echo.
echo Updating code with URL: %TUNNEL_URL%
echo.

REM Update mobile app
powershell -Command "$content = Get-Content 'mobile\services\SocketService.js' -Raw; $content = $content -replace 'const DEFAULT_SERVER_URL = ''[^'']*'';', 'const DEFAULT_SERVER_URL = ''%TUNNEL_URL%'';'; Set-Content 'mobile\services\SocketService.js' -Value $content -NoNewline"

REM Update web dashboard  
powershell -Command "$content = Get-Content 'web\src\App.jsx' -Raw; $content = $content -replace 'const SERVER_URL = process\.env\.VITE_SERVER_URL \|\| ''[^'']*'';', 'const SERVER_URL = process.env.VITE_SERVER_URL || ''%TUNNEL_URL%'';'; Set-Content 'web\src\App.jsx' -Value $content -NoNewline"

echo.
echo ✅ URLs updated!
echo.
echo Mobile: %TUNNEL_URL%
echo Web: %TUNNEL_URL%
echo.
echo Ab rebuild karo:
echo 1. Dashboard: cd web && npm run build
echo 2. APK: cd mobile && eas build --platform android --profile preview
echo.
pause

