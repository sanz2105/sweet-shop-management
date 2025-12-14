@echo off
REM Sweet Shop Management System - Startup Script for Windows

echo.
echo ====================================
echo Sweet Shop Management System
echo ====================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Error: Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo.

REM Get the script directory
set "SCRIPT_DIR=%~dp0"

echo Starting Backend and Frontend servers...
echo.
echo NOTE: You will see two new terminal windows open.
echo - First window: Backend API (running on http://localhost:5000)
echo - Second window: Frontend App (running on http://localhost:3000)
echo.
echo Please wait 10-15 seconds for both servers to start...
echo.

REM Start backend in new window
echo Starting Backend Server...
start "Sweet Shop - Backend API" cmd /k "cd /d "%SCRIPT_DIR%backend" && npm install >nul 2>&1 && npm run dev"

REM Wait a bit for backend to start
timeout /t 5 /nobreak

REM Start frontend in new window
echo Starting Frontend Server...
start "Sweet Shop - Frontend App" cmd /k "cd /d "%SCRIPT_DIR%frontend" && npm install >nul 2>&1 && npm start"

REM Wait for servers
echo.
echo Waiting for servers to initialize...
timeout /t 10 /nobreak

echo.
echo ====================================
echo Servers should now be running:
echo - Frontend: http://localhost:3000
echo - Backend:  http://localhost:5000
echo ====================================
echo.
echo Test Account:
echo   Email: admin@example.com
echo   Password: adminpass
echo   Role: Admin (can add/edit sweets)
echo.
echo You can create new user accounts by registering in the app.
echo.
pause
