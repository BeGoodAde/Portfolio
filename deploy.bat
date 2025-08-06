@echo off
REM CV Portfolio Deployment Script for Windows

echo 🚀 Starting CV Portfolio Deployment...

REM Step 1: Build Frontend
echo 📦 Building frontend...
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Frontend build failed
    exit /b 1
)
echo ✅ Frontend build successful

REM Step 2: Prepare Backend
echo 🔧 Preparing backend...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Backend setup failed
    exit /b 1
)
echo ✅ Backend dependencies installed

REM Step 3: Success Message
echo.
echo 🎉 CV Portfolio is ready for deployment!
echo.
echo 📋 Next Steps:
echo 1. Push to GitHub repository
echo 2. Connect to Netlify for frontend
echo 3. Connect to Railway for backend
echo 4. Configure environment variables
echo 5. Add custom domain (optional)
echo.
echo 📚 See COMPLETE_DEPLOYMENT_GUIDE.md for detailed instructions

pause
