@echo off
setlocal
cd /d "%~dp0"
echo Checking Node...
where node >nul 2>nul || (echo ERROR: Installe Node.js LTS depuis https://nodejs.org & pause & exit /b 1)
echo Installing Electron (first time only)...
call npm init -y >nul 2>nul
call npm i electron@^31 --no-fund --no-audit
echo Launching overlay...
call npx electron .
