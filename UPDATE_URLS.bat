@echo off
echo ========================================
echo    Update Server URLs
echo ========================================
echo.
echo Enter your Render server URL:
echo Example: https://phone-remote-server.onrender.com
echo.
set /p SERVER_URL="Server URL: "

if "%SERVER_URL%"=="" (
    echo.
    echo ❌ No URL provided!
    pause
    exit /b 1
)

echo.
echo Updating code with URL: %SERVER_URL%
echo.

REM Update mobile app
powershell -Command "$content = Get-Content 'mobile\services\SocketService.js' -Raw; $content = $content -replace 'const DEFAULT_SERVER_URL = ''[^'']*'';', 'const DEFAULT_SERVER_URL = ''%SERVER_URL%'';'; Set-Content 'mobile\services\SocketService.js' -Value $content -NoNewline"

REM Update web dashboard  
powershell -Command "$content = Get-Content 'web\src\App.jsx' -Raw; $content = $content -replace 'const SERVER_URL = process\.env\.VITE_SERVER_URL \|\| ''[^'']*'';', 'const SERVER_URL = process.env.VITE_SERVER_URL || ''%SERVER_URL%'';'; Set-Content 'web\src\App.jsx' -Value $content -NoNewline"

echo.
echo ✅ URLs updated!
echo.
echo Mobile: %SERVER_URL%
echo Web: %SERVER_URL%
echo.
echo Next steps:
echo 1. Rebuild dashboard: cd web && npm run build
echo 2. Deploy dashboard to Cloudflare Pages
echo 3. Rebuild APK with new URL
echo.
pause

