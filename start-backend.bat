@echo off
echo Starting CV Portfolio Backend Server...
echo.

cd /d "%~dp0backend"

echo Checking if we're in the correct directory...
echo Current directory: %CD%

echo.
echo Starting Node.js server...
node server.js

pause