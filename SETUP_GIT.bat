@echo off
echo ========================================
echo    Git Setup
echo ========================================
echo.

echo Git is installed! Now configure it:
echo.

set /p GIT_NAME="Enter your name: "
set /p GIT_EMAIL="Enter your email: "

git config --global user.name "%GIT_NAME%"
git config --global user.email "%GIT_EMAIL%"

echo.
echo ✅ Git configured!
echo.
echo Your Git config:
git config --global user.name
git config --global user.email
echo.
pause

