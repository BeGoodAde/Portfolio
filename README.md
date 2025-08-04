# CV & Project Portfolio

> A modern, full-stack web application showcasing professional experience, skills, and projects with an interactive user interface.

## 🌟 Live Demo

**Frontend**: [http://localhost:5175](http://localhost:5175)  
**Backend API**: [http://localhost:5002](http://localhost:5002)

## 📋 Overview

This is a comprehensive CV and Project Portfolio web application built with modern technologies. It features a responsive design, professional UI/UX, and full-stack functionality including CV management, project showcase, and contact form integration.

## 🛠️ Technology Stack

### Frontend
- **React 19** with functional components and hooks
- **Material-UI v7** for consistent, professional styling
- **React Router v7** for seamless navigation
- **Framer Motion** for smooth animations
- **Vite** for fast development and building
- **Axios** for API communication

### Backend
- **Node.js** with Express.js framework
- **SQLite** database for data persistence
- **Knex.js** for database migrations and queries
- **CORS** enabled for cross-origin requests
- **Rate limiting** and security middleware
- **File upload** capabilities for CV management

### Development Tools
- **ESLint** for code quality
- **Git** for version control
- **Environment variables** for configuration
- **Professional project structure**

## 🎯 Key Features

### 📱 **Responsive Portfolio Website**
- Modern, professional design that works on all devices
- Smooth animations and transitions
- Intuitive navigation and user experience

### 📄 **CV Management**
- Upload and manage PDF CVs
- Download and view capabilities
- File validation and security

### 💼 **Project Showcase**
- Integration with GitHub API
- Display repository statistics
- Project filtering and search
- Detailed project information pages

### 📬 **Contact System**
- Professional contact form
- Form validation and error handling
- Email integration capabilities

### 🔧 **Admin Features**
- Project management interface
- CV upload and management
- Contact form submissions tracking

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CV
   ```

2. **Install dependencies**
   ```bash
   # Install frontend dependencies
   npm install
   
   # Install backend dependencies
   cd backend
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy environment template
   cp backend/.env.example backend/.env
   
   # Edit backend/.env with your configuration
   ```

4. **Initialize database**
   ```bash
   cd backend
   npm run migrate
   ```

5. **Start the application**
   ```bash
   # Start backend server (in backend directory)
   npm start
   
   # Start frontend (in root directory)
   npm run dev
   ```

## 📁 Project Structure

```
cv-portfolio/
├── src/                    # Frontend React application
│   ├── components/         # Reusable UI components
│   ├── pages/             # Page-level components
│   ├── services/          # API service functions
│   ├── contexts/          # React Context providers
│   └── hooks/             # Custom React hooks
├── backend/               # Express.js server
│   ├── routes/           # API route handlers
│   ├── models/           # Database models
│   ├── config/           # Configuration files
│   ├── migrations/       # Database migrations
│   └── middleware/       # Custom middleware
├── public/               # Static assets
└── docs/                 # Documentation
```

## 🎨 Features for Recruiters

### **Professional Presentation**
- Clean, modern design that reflects attention to detail
- Responsive layout that works on any device
- Professional typography and color scheme

### **Technical Excellence**
- Modern React patterns with hooks and functional components
- RESTful API design with proper error handling
- Database integration with migrations
- Security best practices implemented

### **Code Quality**
- ESLint configuration for consistent code style
- Modular architecture with separation of concerns
- Environment-based configuration
- Comprehensive error handling

### **Full-Stack Capabilities**
- Frontend-backend integration
- Database design and management
- API development and documentation
- File handling and validation

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/health` | Health check |
| GET    | `/api/projects` | Fetch all projects |
| POST   | `/api/projects` | Create new project |
| GET    | `/api/cv` | Fetch CV information |
| POST   | `/api/cv/upload` | Upload CV file |
| POST   | `/api/contact` | Submit contact form |
| GET    | `/api/github/repos` | Fetch GitHub repositories |
| POST   | `/api/github/sync` | Sync GitHub data |

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```env
# Server Configuration
PORT=5002
NODE_ENV=development

# Database Configuration
DB_CLIENT=sqlite3
DB_FILENAME=./cv_portfolio.db

# Frontend URL
FRONTEND_URL=http://localhost:5175

# GitHub Integration
GITHUB_TOKEN=your_github_token_here
GITHUB_USERNAME=your_username_here

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password_here
```

**Frontend (.env)**
```env
VITE_API_URL=http://localhost:5002
```

## 🚀 Deployment

This application is ready for deployment to various platforms:

- **Frontend**: Vercel, Netlify, or any static hosting
- **Backend**: Heroku, Railway, or any Node.js hosting
- **Database**: PostgreSQL for production (SQLite for development)

## 📈 Performance Features

- **Fast Loading**: Vite for optimized builds
- **Responsive Images**: Optimized asset loading
- **API Optimization**: Efficient data fetching
- **Caching**: Browser caching strategies
- **Compression**: Gzip compression enabled

## 🔐 Security Features

- **Rate Limiting**: Protection against spam and abuse
- **CORS Configuration**: Secure cross-origin requests
- **Input Validation**: Server-side validation for all inputs
- **File Upload Security**: Secure file handling
- **Environment Variables**: Sensitive data protection

## 📝 License

This project is created as a professional portfolio showcase.

---

**Built with ❤️ using modern web technologies**

*This project demonstrates proficiency in full-stack web development, modern React patterns, Node.js backend development, database design, and professional software development practices.*
