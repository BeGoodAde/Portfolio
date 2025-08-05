# 🚀 CV & Project Portfolio - Full Stack Web Application

[![React](https://img.shields.io/badge/React-19.x-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-24.x-green.svg)](https://nodejs.org/)
[![Material-UI](https://img.shields.io/badge/Material--UI-7.x-blue.svg)](https://mui.com/)
[![Express](https://img.shields.io/badge/Express-4.x-lightgrey.svg)](https://expressjs.com/)

A modern, responsive CV and project portfolio web application built with React.js and Node.js. Features a professional design, file upload capabilities, GitHub integration, and a contact form with backend API support.

## 🌟 Live Demo

- **Frontend**: `http://localhost:5175` (Development)
- **Backend API**: `http://localhost:5002` (Development)

## ✨ Key Features

### 🎨 Frontend Features
- **Modern React Architecture** - Built with React 19 and functional components
- **Professional UI/UX** - Material-UI components with responsive design
- **Smooth Animations** - Framer Motion for engaging user interactions
- **CV Management** - PDF upload, preview, and download functionality
- **Project Showcase** - Dynamic project cards with GitHub integration
- **Contact Form** - Professional contact form with validation
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Dark/Light Theme** - Customizable Material-UI theme system

### ⚡ Backend Features
- **RESTful API** - Well-structured endpoints for all operations
- **File Upload** - Secure CV upload with validation and storage
- **Database Integration** - SQLite database with migration support
- **GitHub API** - Automatic repository fetching and display
- **Contact Management** - Form submission handling and storage
- **Security** - Helmet, CORS, rate limiting, and input validation
- **Error Handling** - Comprehensive error logging and user feedback

### 🔧 Technical Highlights
- **Full Stack Architecture** - Separated frontend and backend concerns
- **Database Migrations** - Version-controlled schema management
- **Environment Configuration** - Secure configuration management
- **API Integration** - Frontend-backend communication with Axios
- **File Management** - Multer-based file upload system
- **Authentication Ready** - JWT token infrastructure in place

## 🛠 Tech Stack

### Frontend Technologies
- **React.js 19** - Modern JavaScript library with hooks and functional components
- **Vite 7** - Lightning-fast build tool and development server
- **Material-UI (MUI) 7** - Google's Material Design components for React
- **React Router Dom 7** - Declarative routing for single-page applications
- **Framer Motion 12** - Production-ready motion library for React
- **Axios 1.11** - Promise-based HTTP client for API requests
- **React Dropzone 14** - Simple HTML5 drag-drop zone for files
- **Emotion** - Performant and flexible CSS-in-JS library

### Backend Technologies
- **Node.js 24** - JavaScript runtime built on Chrome's V8 engine
- **Express.js 4** - Fast, unopinionated web framework for Node.js
- **SQLite 3** - Self-contained, serverless SQL database engine
- **Knex.js** - SQL query builder with migrations and schema management
- **JWT (jsonwebtoken)** - Secure authentication with JSON Web Tokens
- **Multer** - Node.js middleware for handling multipart/form-data
- **Helmet** - Security middleware for Express applications
- **CORS** - Cross-Origin Resource Sharing middleware
- **Morgan** - HTTP request logger middleware
- **Express Rate Limit** - Basic rate-limiting middleware
- **Compression** - Node.js compression middleware

### Development Tools & Best Practices
- **ESLint** - Static code analysis tool for identifying patterns
- **VS Code** - Primary development environment
- **Git** - Version control system
- **npm** - Package manager and build scripts
- **Environment Variables** - Secure configuration management
- **RESTful API Design** - Standard HTTP methods and status codes
- **Database Migrations** - Version-controlled database schema changes
- **Error Handling** - Comprehensive error catching and logging

## 🏗 Architecture & Design Patterns

### Frontend Architecture
- **Component-Based Architecture** - Reusable, modular React components
- **Hooks Pattern** - Modern React state management with useState, useEffect
- **Context API** - Global state management for authentication and projects
- **Custom Hooks** - Reusable stateful logic extraction
- **Higher-Order Components** - Enhanced component functionality
- **Responsive Design** - Mobile-first approach with Material-UI breakpoints

### Backend Architecture
- **MVC Pattern** - Model-View-Controller separation of concerns
- **RESTful API** - Resource-based URLs with standard HTTP methods
- **Middleware Pipeline** - Modular request processing
- **Database Layer** - Query builder abstraction with Knex.js
- **Error Handling** - Centralized error processing and logging
- **Security First** - Helmet, CORS, rate limiting, and input validation

### Database Design
```sql
-- Users table for authentication
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Projects table for portfolio items
CREATE TABLE projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  tech_stack TEXT,
  github_url VARCHAR(255),
  demo_url VARCHAR(255),
  image_url VARCHAR(255),
  featured BOOLEAN DEFAULT FALSE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- CVs table for file management
CREATE TABLE cvs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  filename VARCHAR(255) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(255) NOT NULL,
  file_size INTEGER,
  uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Contact submissions table
CREATE TABLE contact_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** (v8 or higher)
- **Git** for version control

### Installation & Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd CV
```

2. **Install Frontend Dependencies**
```bash
npm install
```

3. **Install Backend Dependencies**
```bash
cd backend
npm install
cd ..
```

4. **Environment Configuration**
```bash
# Copy environment template
cp backend/.env.example backend/.env

# Edit the .env file with your configuration
```

5. **Database Setup**
```bash
cd backend
npm run migrate
cd ..
```

6. **Start the Development Servers**

**Option 1: Manual Start**
```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
cd backend
node server.js
```

**Option 2: Batch Script (Windows)**
```bash
# Start backend
start-backend.bat

# Start frontend (separate terminal)
npm run dev
```

### 🌐 Application URLs
- **Frontend**: `http://localhost:5175`
- **Backend API**: `http://localhost:5002`
- **API Health Check**: `http://localhost:5002/health`

## 📁 Project Structure

```
CV/
├── src/                          # Frontend source code
│   ├── components/               # Reusable React components
│   │   ├── Navbar.jsx           # Navigation component
│   │   └── Footer.jsx           # Footer component
│   ├── pages/                   # Page-level components
│   │   ├── HomePage.jsx         # Landing page
│   │   ├── AboutPage.jsx        # About/Skills page
│   │   ├── CVPage.jsx           # CV upload/display
│   │   ├── ProjectsPage.jsx     # Projects showcase
│   │   ├── ProjectDetailsPage.jsx # Individual project view
│   │   └── ContactPage.jsx      # Contact form
│   ├── services/                # API service functions
│   │   ├── apiService.js        # Backend API calls
│   │   └── githubService.js     # GitHub API integration
│   ├── contexts/                # React Context providers
│   │   ├── AuthContext.jsx      # Authentication state
│   │   └── ProjectContext.jsx   # Project data state
│   └── hooks/                   # Custom React hooks
├── backend/                     # Backend source code
│   ├── routes/                  # API route handlers
│   │   ├── cv.js               # CV-related endpoints
│   │   ├── projects.js         # Project endpoints
│   │   ├── contact.js          # Contact form endpoints
│   │   └── github.js           # GitHub integration
│   ├── config/                 # Configuration files
│   │   └── database.js         # Database connection
│   ├── migrations/             # Database migration files
│   │   └── 001_initial_schema.js
│   ├── middleware/             # Custom middleware
│   ├── models/                 # Database models
│   ├── uploads/                # File upload directory
│   ├── .env                    # Environment variables
│   ├── .env.example           # Environment template
│   ├── server.js              # Express server entry point
│   └── package.json           # Backend dependencies
├── public/                     # Static assets
├── package.json               # Frontend dependencies
├── vite.config.js            # Vite configuration
├── eslint.config.js          # ESLint configuration
├── start-backend.bat         # Windows batch script
└── README.md                 # This file
```

## 🔌 API Endpoints

### CV Management
- `GET /api/cv` - Retrieve uploaded CVs
- `POST /api/cv/upload` - Upload new CV file
- `DELETE /api/cv/:id` - Delete CV file

### Project Management
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Contact Form
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get contact submissions (admin)

### GitHub Integration
- `GET /api/github/repos` - Fetch GitHub repositories
- `POST /api/github/sync` - Sync repositories with database

### Health Check
- `GET /health` - Server health status

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```env
# Database Configuration
DB_CLIENT=sqlite3
DB_FILENAME=./cv_portfolio.db

# Server Configuration
PORT=5002
NODE_ENV=development

# Frontend URL
FRONTEND_URL=http://localhost:5175

# GitHub API (Optional)
GITHUB_TOKEN=your_github_token_here
GITHUB_USERNAME=yourusername

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_here

# Email Configuration (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password_here

# File Upload Configuration
UPLOAD_DIR=uploads
MAX_FILE_SIZE=10485760  # 10MB
```

**Frontend (.env)**
```env
VITE_API_URL=http://localhost:5002
```

## 🧪 Development & Testing

### Available Scripts

**Frontend Scripts:**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

**Backend Scripts:**
```bash
npm run migrate      # Run database migrations
npm run rollback     # Rollback migrations
npm start           # Start production server
npm run dev         # Start development server
```

### Development Workflow
1. **Start both servers** (frontend and backend)
2. **Make changes** to your code
3. **Test functionality** in the browser
4. **Check API responses** using browser dev tools
5. **Commit changes** with descriptive messages

## 🚀 Deployment

### Production Build
```bash
# Build frontend
npm run build

# The build output will be in the 'dist' directory
# Serve using any static hosting service (Vercel, Netlify, etc.)
```

### Backend Deployment
- Configure environment variables for production
- Use a production database (PostgreSQL recommended)
- Deploy to services like Heroku, Railway, or DigitalOcean
- Set up proper logging and monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Contact & Support

- **Developer**: [Your Name]
- **Email**: [your.email@example.com]
- **LinkedIn**: [Your LinkedIn Profile]
- **GitHub**: [Your GitHub Profile]

## 🎯 Future Enhancements

- [ ] User authentication and authorization
- [ ] Admin dashboard for content management
- [ ] Blog integration
- [ ] Advanced project filtering and search
- [ ] Email notifications for contact form
- [ ] Analytics and visitor tracking
- [ ] SEO optimization
- [ ] Progressive Web App (PWA) features
- [ ] Multi-language support
- [ ] Advanced file management
- [ ] Integration with more APIs (LinkedIn, Twitter)

---

**Built with ❤️ using React.js and Node.js**
