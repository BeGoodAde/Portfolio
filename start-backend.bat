@echo off
echo ================================================
echo    Starting CV Portfolio Backend Server
echo ================================================
echo.

cd /d "%~dp0backend"

echo Checking Node.js installation...
node --version
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    pause
    exit /b 1
)

echo.
echo Current directory: %CD%
echo.

echo Checking if server.js exists...
if not exist "server.js" (
    echo ERROR: server.js not found in backend directory
    pause
    exit /b 1
)

echo.
echo Starting backend server on port 5002...
echo Press Ctrl+C to stop the server
echo.
echo Backend API will be available at: http://localhost:5002
echo Health check endpoint: http://localhost:5002/health
echo.

node server.js

pause