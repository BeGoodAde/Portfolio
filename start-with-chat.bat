@echo off
echo Starting CV Portfolio with Live Chat System...
echo.

echo [1/2] Starting Backend Server with WebSocket...
start "Backend Server" cmd /k "cd backend && npm run dev"

echo [2/2] Waiting 3 seconds for backend to initialize...
timeout /t 3 /nobreak > nul

echo Starting Frontend...
start "Frontend Server" cmd /k "npm run dev"

echo.
echo ===================================
echo CV Portfolio Live Chat System Started!
echo ===================================
echo.
echo Frontend: http://localhost:5173
echo Backend API: http://localhost:3001
echo WebSocket: ws://localhost:8080
echo.
echo Live Chat Features:
echo - Real-time messaging with recruiters
echo - iOS push notifications (when configured)
echo - Email notifications for new chats
echo - Recruiter information collection
echo.
echo See LIVE_CHAT_SETUP.md for iOS notification setup
echo.
pause
