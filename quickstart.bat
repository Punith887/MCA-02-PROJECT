@echo off
REM Quick Start Script for Todo Application (Windows)
REM No database setup required!

echo.
echo ==========================================
echo Todo Application - Quick Start (Windows)
echo ==========================================

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Node.js not found!
    echo Please download and install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js found: ^(Check versions below^)
node --version
npm --version

echo.
echo Checking directory structure...
if exist backend (echo  ✓ backend folder found) else (echo  ✗ backend folder NOT found)
if exist frontend (echo  ✓ frontend folder found) else (echo  ✗ frontend folder NOT found)

echo.
echo ==========================================
echo QUICK START (No Database Setup!)
echo ==========================================
echo.
echo 1. START BACKEND SERVER
echo    - Open Command Prompt
echo    - cd backend
echo    - npm install (first time only)
echo    - npm start
echo    - Wait for: "Server running on http://localhost:5000"
echo.
echo 2. START FRONTEND SERVER
echo    - Open NEW Command Prompt
echo    - cd frontend
echo    - npm install (first time only)
echo    - npm start
echo    - Browser opens at http://localhost:3000
echo.
echo 3. USE THE APP
echo    - Create, edit, delete todos
echo    - Data stored in memory (resets on server restart)
echo.
echo ==========================================
echo That's it! No database configuration needed.
echo Press any key to continue...
echo ==========================================
pause
