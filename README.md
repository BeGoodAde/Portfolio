# CV & Project Portfolio

> A modern, full-stack web application showcasing professional experience, skills, and projects with integrated CV management and GitHub repository showcase.

## 🌟 Live Demo

**Frontend**: [http://localhost:5175](http://localhost:5175) (when running locally)
**Backend API**: [http://localhost:5002](http://localhost:5002) (when running locally)

## 🎯 Overview

This is a comprehensive portfolio website built with modern web technologies, featuring:

- **Professional Portfolio Display** - Showcasing skills, experience, and projects
- **Interactive CV Management** - Upload, view, and download CV files
- **GitHub Integration** - Automatic project fetching from GitHub repositories
- **Contact Form** - Professional contact system with backend integration
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX** - Built with Material-UI for a polished, professional look

## 🚀 Technologies Used

### Frontend
- **React.js** (v19.1.0) - Modern UI library with hooks and functional components
- **Material-UI** (v7.2.0) - Professional React component library
- **React Router** (v7.7.1) - Client-side routing and navigation
- **Framer Motion** - Smooth animations and transitions
- **Axios** - HTTP client for API communication
- **Vite** - Fast build tool and development server

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **SQLite** - Lightweight database for development
- **Knex.js** - SQL query builder and database migrations
- **Multer** - File upload handling
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
cv-portfolio/
├── src/
│   ├── components/     # Reusable React components
│   ├── pages/         # Page-level components
│   ├── services/      # API service functions
│   ├── contexts/      # React Context providers
│   └── hooks/         # Custom React hooks
├── backend/
│   ├── routes/           # API route handlers
│   ├── models/           # Database models
│   ├── config/           # Configuration files
│   ├── migrations/       # Database migrations
│   └── server.js         # Express server entry point
├── public/           # Static assets
└── package.json      # Project dependencies
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)
- Git

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cv-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the database**
   ```bash
   cd backend
   npm run migrate
   ```

4. **Start the development servers**
   
   **Windows (Recommended):**
   ```bash
   # Start frontend
   npm run dev
   
   # Start backend
   ./start-backend.bat
   ```
   
   **Manual start:**
   ```bash
   # Terminal 1 - Frontend
   npm run dev
   
   # Terminal 2 - Backend
   cd backend
   node server.js
   ```

5. **Access the application**
   - Frontend: http://localhost:5175
   - Backend API: http://localhost:5002

## 🎨 Features

### 🏠 **Homepage**
- Professional introduction and overview
- Call-to-action buttons for key sections
- Responsive hero section with animations

### 👨‍💼 **About Page**
- Detailed professional background
- Skills showcase with categorized icons
- Experience timeline
- Education and certifications

### 📄 **CV Management**
- Upload PDF CV files
- View uploaded CVs in-browser
- Download CV functionality
- File validation and error handling

### 💼 **Projects Portfolio**
- GitHub repository integration
- Project cards with descriptions
- Technology tags and icons
- Live demo and repository links

### 📧 **Contact Form**
- Professional contact form with backend integration
- Form validation and error handling
- Success/error notifications

## 🔗 API Endpoints

- `GET /api/cv` - Retrieve uploaded CVs
- `POST /api/cv/upload` - Upload new CV file
- `GET /api/projects` - Get all projects
- `POST /api/contact` - Submit contact form
- `GET /api/github/repos` - Get GitHub repositories
- `GET /health` - Server health status

## 🎯 For Recruiters & Employers

This portfolio demonstrates:

### Technical Skills
- **Full-Stack Development** - React.js frontend with Node.js backend
- **Modern JavaScript** - ES6+, async/await, destructuring
- **Database Design** - SQLite with proper migrations
- **API Development** - RESTful endpoints with proper error handling
- **Responsive Design** - Mobile-first approach with Material-UI
- **Version Control** - Git workflow and documentation

### Professional Features
- **Clean, Modern UI** - Attention to design and user experience
- **Performance Optimized** - Fast loading and smooth interactions
- **Accessibility** - WCAG compliant design patterns
- **Security Best Practices** - Input validation, CORS, security headers

---

*Built with ❤️ using React, Node.js, and modern web technologies*
