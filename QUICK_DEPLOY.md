# 🚀 DEPLOYMENT CHECKLIST

## ✅ Pre-Deployment (COMPLETE)
- [x] Project built and tested
- [x] Git repository initialized
- [x] Environment variable templates created
- [x] Deployment configurations ready
- [x] Documentation complete

## 📋 DEPLOYMENT STEPS

### Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. Name your repository: `cv-portfolio` or similar
3. Set to **Public** (required for free hosting)
4. Don't initialize with README (already have one)
5. Click "Create repository"

### Step 2: Push to GitHub
```bash
# Add your GitHub repository as remote
git remote add origin https://github.com/YOURUSERNAME/cv-portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Deploy Frontend (Choose ONE)

#### Option A: Netlify (Recommended)
1. Go to https://app.netlify.com/
2. Click "New site from Git"
3. Choose GitHub and select your repository
4. Set build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Set environment variables:
   - `VITE_API_BASE_URL`: (will set after backend deployment)
6. Click "Deploy site"
7. Your site will be at: `https://RANDOM-NAME.netlify.app`

#### Option B: Vercel
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Framework preset: **Vite**
4. Root Directory: `./` (leave default)
5. Build command: `npm run build`
6. Install command: `npm install`
7. Output directory: `dist`
8. Click "Deploy"

### Step 4: Deploy Backend

#### Option A: Railway (Recommended)
1. Go to https://railway.app/
2. Click "Deploy from GitHub repo"
3. Select your repository
4. Click "Deploy Now"
5. Go to Settings > General
6. Set **Root Directory**: `backend`
7. Go to Variables tab and add:
   ```
   NODE_ENV=production
   PORT=3001
   ALLOWED_ORIGINS=https://your-frontend-url.netlify.app
   ```
8. Your backend will be at: `https://PROJECT-NAME.railway.app`

#### Option B: Heroku Alternative (Render.com)
1. Go to https://render.com/
2. Click "New" > "Web Service"
3. Connect your GitHub repository
4. Set:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variables in dashboard

### Step 5: Update Environment Variables

#### Update Frontend Environment
1. In your hosting platform (Netlify/Vercel):
2. Set `VITE_API_BASE_URL` to your backend URL:
   ```
   VITE_API_BASE_URL=https://your-backend.railway.app/api
   ```

#### Update Backend Environment
1. In Railway/Render dashboard:
2. Update `ALLOWED_ORIGINS` to your frontend URL:
   ```
   ALLOWED_ORIGINS=https://your-site.netlify.app
   ```

### Step 6: Test Everything
1. Visit your frontend URL
2. Test image upload functionality
3. Test chat system
4. Verify CV upload works
5. Check mobile responsiveness

## 🌐 YOUR LIVE URLS
- **Frontend**: https://your-site.netlify.app
- **Backend**: https://your-backend.railway.app

## 🎯 ESTIMATED COSTS (2 Years)
- **Netlify**: Free (100GB/month)
- **Railway**: $0 (free tier) or $5/month
- **Custom Domain**: $10-15/year (optional)
- **Total**: $0-130 for 2 years

## 🔧 MAINTENANCE
- **Auto-deployments**: Set up via GitHub integration
- **Monitoring**: Check uptime occasionally
- **Updates**: Push to GitHub to auto-deploy

## 📞 SUPPORT
- Documentation: `COMPLETE_DEPLOYMENT_GUIDE.md`
- Issues: Check hosting platform docs
- Code: All commented and documented

🎉 **Your professional CV portfolio will be live in ~15-30 minutes!**
