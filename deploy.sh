#!/bin/bash

# CV Portfolio Deployment Script
echo "🚀 Starting CV Portfolio Deployment..."

# Step 1: Build Frontend
echo "📦 Building frontend..."
npm run build
if [ $? -eq 0 ]; then
    echo "✅ Frontend build successful"
else
    echo "❌ Frontend build failed"
    exit 1
fi

# Step 2: Prepare Backend
echo "🔧 Preparing backend..."
cd backend
npm install
if [ $? -eq 0 ]; then
    echo "✅ Backend dependencies installed"
else
    echo "❌ Backend setup failed"
    exit 1
fi

# Step 3: Success Message
echo ""
echo "🎉 CV Portfolio is ready for deployment!"
echo ""
echo "📋 Next Steps:"
echo "1. Push to GitHub repository"
echo "2. Connect to Netlify for frontend"
echo "3. Connect to Railway for backend"
echo "4. Configure environment variables"
echo "5. Add custom domain (optional)"
echo ""
echo "📚 See COMPLETE_DEPLOYMENT_GUIDE.md for detailed instructions"
