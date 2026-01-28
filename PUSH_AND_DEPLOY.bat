@echo off
echo ========================================
echo    Push to GitHub & Deploy Guide
echo ========================================
echo.

echo [1/3] Checking Git status...
git status
echo.

echo [2/3] Ready to push to GitHub!
echo.
echo ⚠️  IMPORTANT: Pehle GitHub repository banao:
echo    1. Go to: https://github.com/new
echo    2. Repository name: phone-remote-server
echo    3. Make it Public
echo    4. DO NOT initialize with README
echo    5. Click "Create repository"
echo.
echo [3/3] After creating repository, run these commands:
echo.
echo    git remote add origin https://github.com/YOUR_USERNAME/phone-remote-server.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo Or if remote already exists:
echo    git push
echo.
pause

