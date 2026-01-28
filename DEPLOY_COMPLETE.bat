@echo off
echo ========================================
echo    Complete Deployment Setup
echo ========================================
echo.

REM Step 1: Configure Git
echo [1/5] Configuring Git...
call SETUP_GIT.bat

REM Step 2: Initialize Git repo
echo.
echo [2/5] Initializing Git repository...
cd /d C:\apk
if not exist .git (
    git init
    echo ✅ Git repository initialized
) else (
    echo ✅ Git repository already exists
)

REM Step 3: Create .gitignore
echo.
echo [3/5] Creating .gitignore...
(
echo node_modules/
echo .env
echo .env.local
echo dist/
echo build/
echo *.log
echo .DS_Store
echo .vscode/
echo .idea/
echo *.swp
echo *.swo
echo *~
echo .expo/
echo .expo-shared/
echo android/
echo ios/
) > .gitignore
echo ✅ .gitignore created

REM Step 4: Add files
echo.
echo [4/5] Adding files to Git...
git add .
echo ✅ Files added

REM Step 5: Commit
echo.
echo [5/5] Creating initial commit...
git commit -m "Initial commit - Ready for cloud deployment"
echo ✅ Commit created

echo.
echo ========================================
echo    Git Setup Complete!
echo ========================================
echo.
echo 📋 Next Steps:
echo    1. Create GitHub repository:
echo       - Go to: https://github.com/new
echo       - Repository name: phone-remote-server
echo       - Make it Public
echo       - Click "Create repository"
echo.
echo    2. Push to GitHub:
echo       git remote add origin https://github.com/YOUR_USERNAME/phone-remote-server.git
echo       git branch -M main
echo       git push -u origin main
echo.
echo    3. Deploy on Render:
echo       - Go to: https://render.com
echo       - New + → Web Service
echo       - Connect GitHub repo
echo       - Configure and deploy
echo.
pause

