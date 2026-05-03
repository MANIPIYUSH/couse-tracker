@echo off
setlocal enabledelayedexpansion

echo ===========================================
echo    Course Progress Tracker Setup Script
echo ===========================================
echo.

echo Checking prerequisites...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm is not installed!
    echo npm usually comes with Node.js. Please reinstall Node.js.
    echo.
    pause
    exit /b 1
)

echo Prerequisites check passed!
echo.

REM Check Node.js version (should be 16+)
for /f "tokens=1 delims=." %%a in ('node --version') do set NODE_MAJOR=%%a
set NODE_MAJOR=!NODE_MAJOR:~1!
if !NODE_MAJOR! lss 16 (
    echo WARNING: Node.js version !NODE_MAJOR! detected.
    echo This project requires Node.js 16 or higher.
    echo Please upgrade Node.js from https://nodejs.org/
    echo.
    choice /c yn /m "Continue anyway?"
    if !errorlevel! equ 2 exit /b 1
)

echo Installing dependencies...
echo This may take a few minutes...
echo.

npm install

if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies!
    echo Please check your internet connection and try again.
    echo.
    pause
    exit /b 1
)

echo.
echo Dependencies installed successfully!
echo.

echo ===========================================
echo    Setup Complete!
echo ===========================================
echo.
echo To start the development server, run:
echo   npm run dev
echo.
echo Then open your browser and go to:
echo   http://localhost:5173
echo.
echo Happy learning! 📚
echo.
pause