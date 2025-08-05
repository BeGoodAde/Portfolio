@echo off
echo Starting CV Portfolio Backend Server...
echo.
cd /d "%~dp0backend"
echo Current directory: %CD%
echo.
echo Installing dependencies (if needed)...
call npm install
echo.
echo Starting server on port 5002...
echo Open http://localhost:5002/health to test
echo.
node server.js
pause