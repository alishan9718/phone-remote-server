@echo off
echo ========================================
echo    Quick Deploy to Render
echo ========================================
echo.

echo [STEP 1] Create GitHub Repository
echo.
echo ⚠️  IMPORTANT: Pehle ye karo:
echo    1. Browser me jao: https://github.com/new
echo    2. Repository name: phone-remote-server
echo    3. Public select karo
echo    4. README/.gitignore mat add karo
echo    5. "Create repository" click karo
echo.
echo Repository banane ke baad, yaha apna username enter karo:
set /p GITHUB_USER="GitHub Username: "

if "%GITHUB_USER%"=="" (
    echo.
    echo ❌ Username required!
    pause
    exit /b 1
)

echo.
echo [STEP 2] Adding remote and pushing...
echo.

REM Check if remote exists
git remote get-url origin >nul 2>&1
if errorlevel 1 (
    echo Adding remote: https://github.com/%GITHUB_USER%/phone-remote-server.git
    git remote add origin https://github.com/%GITHUB_USER%/phone-remote-server.git
) else (
    echo Remote already exists, updating...
    git remote set-url origin https://github.com/%GITHUB_USER%/phone-remote-server.git
)

echo.
echo Renaming branch to main...
git branch -M main

echo.
echo Pushing to GitHub...
git push -u origin main

if errorlevel 1 (
    echo.
    echo ❌ Push failed!
    echo.
    echo Check:
    echo  1. GitHub repository created?
    echo  2. Username correct?
    echo  3. Internet connection?
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ Code pushed to GitHub!
echo.
echo [STEP 3] Now deploy on Render:
echo.
echo    1. Go to: https://render.com
echo    2. Sign up (GitHub login)
echo    3. New + → Web Service
echo    4. Connect: phone-remote-server
echo    5. Configure:
echo       - Root Directory: server
echo       - Build: npm install
echo       - Start: npm start
echo    6. Create Web Service
echo.
echo Full guide: FINAL_DEPLOYMENT_STEPS.md
echo.
pause

