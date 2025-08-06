# CV Portfolio Project Documentation

## Project Overview

A modern, responsive CV and portfolio web application built with React.js and Node.js, featuring live chat functionality, professional project showcasing, and recruiter-focused design elements. The application demonstrates full-stack development capabilities with real-time communication features and modern UI/UX design principles.

## Table of Contents

1. [Project Architecture](#project-architecture)
2. [Technology Stack](#technology-stack)
3. [Features](#features)
4. [Installation and Setup](#installation-and-setup)
5. [Project Structure](#project-structure)
6. [Component Documentation](#component-documentation)
7. [API Documentation](#api-documentation)
8. [Database Schema](#database-schema)
9. [Development Guidelines](#development-guidelines)
10. [Deployment](#deployment)
11. [Troubleshooting](#troubleshooting)

## Project Architecture

### Frontend Architecture
- **Framework**: React.js 19 with functional components and hooks
- **Routing**: React Router DOM 7 for client-side navigation
- **Styling**: CSS3 with modern features including gradients, backdrop filters, and animations
- **State Management**: React Context API for global state management
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Runtime**: Node.js 24
- **Framework**: Express.js for RESTful API development
- **Real-time Communication**: WebSocket implementation for live chat
- **Database**: SQLite with Knex.js query builder
- **Migration System**: Knex.js migrations for database schema management

### Communication Flow
- Frontend communicates with backend via REST APIs
- Real-time features implemented using WebSocket connections
- Database operations handled through Knex.js ORM
- File uploads managed through Express middleware

## Technology Stack

### Frontend Technologies
- **React.js 19**: Component-based UI development
- **React Router DOM 7**: Client-side routing and navigation
- **Material-UI 7**: Component library for consistent design
- **CSS3**: Advanced styling with modern features
- **JavaScript ES6+**: Modern JavaScript features and syntax

### Backend Technologies
- **Node.js 24**: Server-side JavaScript runtime
- **Express.js**: Web application framework
- **WebSocket**: Real-time bidirectional communication
- **SQLite**: Lightweight relational database
- **Knex.js**: SQL query builder and migration tool

### Development Tools
- **Vite**: Fast build tool and development server
- **ESLint**: Code linting and quality assurance
- **Git**: Version control system
- **npm**: Package management

## Features

### Core Portfolio Features
- **Professional Homepage**: Modern hero section with gradient backgrounds and animations
- **Project Showcase**: Detailed project presentations with technology stacks and business impact
- **Skills Display**: Interactive skill badges with proficiency levels
- **Contact Information**: Professional contact details and social media links
- **CV/Resume Section**: Downloadable resume and detailed experience information

### Advanced Features
- **Live Chat System**: Real-time messaging with recruiters and visitors
- **Auto-timeout Functionality**: Automatic chat session termination after inactivity
- **iOS Push Notifications**: Mobile notification support for chat messages
- **Image Upload System**: Professional image management with validation
- **Responsive Design**: Mobile-first approach with cross-device compatibility
- **GitHub Integration**: Direct links to source code repositories

### Professional Features
- **Recruiter Dashboard**: Dedicated sections for hiring managers
- **Business Impact Metrics**: Quantified project outcomes and achievements
- **Technical Excellence Showcase**: Code quality demonstrations and best practices
- **Open to Work Integration**: Professional availability status display

## Installation and Setup

### Prerequisites
- Node.js version 18 or higher
- npm package manager
- Git for version control

### Frontend Setup
```bash
# Navigate to project directory
cd CV

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install backend dependencies
npm install

# Run database migrations
npm run migrate

# Start backend server
npm run start

# Start with development features
npm run dev
```

### Environment Configuration
Create environment files for both frontend and backend:

**Frontend (.env)**
```
VITE_API_URL=http://localhost:3001
VITE_WS_URL=ws://localhost:3001
```

**Backend (.env)**
```
PORT=3001
DB_PATH=./cv_portfolio.db
JWT_SECRET=your_jwt_secret_here
APNS_KEY_PATH=./path/to/apns/key.p8
APNS_KEY_ID=your_apns_key_id
APNS_TEAM_ID=your_apns_team_id
```

## Project Structure

```
CV/
├── backend/                 # Backend application
│   ├── config/             # Database configuration
│   ├── middleware/         # Express middleware
│   ├── migrations/         # Database migration files
│   ├── models/            # Data models
│   ├── routes/            # API route handlers
│   ├── server.js          # Main server file
│   ├── websocket.js       # WebSocket implementation
│   └── package.json       # Backend dependencies
├── src/                   # Frontend source code
│   ├── components/        # Reusable React components
│   │   ├── Footer.jsx     # Website footer
│   │   ├── ImageUpload.jsx # Image upload functionality
│   │   ├── LiveChat.jsx   # Real-time chat component
│   │   └── Navbar.jsx     # Navigation component
│   ├── contexts/          # React Context providers
│   │   ├── AuthContext.jsx # Authentication state
│   │   └── ProjectContext.jsx # Project data management
│   ├── pages/             # Main application pages
│   │   ├── AboutPage.jsx  # About/bio information
│   │   ├── ContactPage.jsx # Contact form and details
│   │   ├── CVPage.jsx     # Resume/CV display
│   │   ├── GitHubPage.jsx # GitHub integration
│   │   ├── HomePage.jsx   # Landing page
│   │   ├── ProjectDetailsPage.jsx # Individual project details
│   │   └── ProjectsPage.jsx # Project portfolio
│   ├── services/          # API and external services
│   │   ├── apiService.js  # Backend API communication
│   │   └── githubService.js # GitHub API integration
│   ├── App.jsx           # Main application component
│   ├── App.css           # Global styles
│   ├── index.css         # Base styles
│   └── main.jsx          # Application entry point
├── public/               # Static assets
├── package.json          # Frontend dependencies
├── vite.config.js        # Vite configuration
└── README.md            # Project documentation
```

## Component Documentation

### Core Components

#### HomePage Component
**Purpose**: Main landing page showcasing professional summary and key technologies
**Location**: `src/pages/HomePage.jsx`
**Features**:
- Modern hero section with gradient backgrounds
- Professional overview with experience metrics
- Interactive technology showcase with skill levels
- Recruiter-focused call-to-action sections
- Responsive design with mobile optimization

#### LiveChat Component
**Purpose**: Real-time messaging system for visitor engagement
**Location**: `src/components/LiveChat.jsx`
**Features**:
- WebSocket-based real-time communication
- Auto-timeout after 2 minutes of inactivity
- Recruiter information collection
- iOS push notification integration
- Message history and session management

#### ProjectsPage Component
**Purpose**: Portfolio showcase with detailed project information
**Location**: `src/pages/ProjectsPage.jsx`
**Features**:
- Project grid layout with hover animations
- Technology stack display with visual indicators
- Business impact metrics for each project
- GitHub repository integration
- Recruiter-focused project presentations

#### ImageUpload Component
**Purpose**: Professional image management system
**Location**: `src/components/ImageUpload.jsx`
**Features**:
- File validation and type checking
- Image preview with circular cropping
- Upload progress indication
- Error handling and user feedback
- Integration with backend storage

### Navigation Components

#### Navbar Component
**Purpose**: Primary navigation and branding
**Location**: `src/components/Navbar.jsx`
**Features**:
- Responsive navigation menu
- Active route highlighting
- Mobile hamburger menu
- Brand identity display
- Smooth navigation transitions

#### Footer Component
**Purpose**: Website footer with additional links
**Location**: `src/components/Footer.jsx`
**Features**:
- Contact information display
- Social media links
- Copyright information
- Responsive layout

## API Documentation

### REST API Endpoints

#### Contact Management
- **POST /api/contact**: Submit contact form
- **GET /api/contact**: Retrieve contact submissions
- **PUT /api/contact/:id**: Update contact information
- **DELETE /api/contact/:id**: Remove contact entry

#### Project Management
- **GET /api/projects**: Fetch all projects
- **GET /api/projects/:id**: Get specific project details
- **POST /api/projects**: Create new project
- **PUT /api/projects/:id**: Update project information
- **DELETE /api/projects/:id**: Remove project

#### CV/Resume Management
- **GET /api/cv**: Retrieve CV information
- **PUT /api/cv**: Update CV details
- **GET /api/cv/download**: Download resume file

#### Notification System
- **POST /api/notifications/register**: Register device for notifications
- **POST /api/notifications/send**: Send push notification
- **GET /api/notifications/history**: Retrieve notification history

### WebSocket Events

#### Chat System Events
- **connection**: Client connects to chat system
- **join-chat**: User joins chat room
- **message**: Send/receive chat messages
- **typing**: Typing indicator events
- **disconnect**: Client disconnects from chat
- **timeout-warning**: Inactivity timeout warning
- **session-end**: Chat session termination

## Database Schema

### Tables Structure

#### contacts
- **id**: Primary key, auto-increment
- **name**: Contact person name
- **email**: Email address
- **subject**: Message subject
- **message**: Contact message content
- **created_at**: Timestamp of submission
- **status**: Processing status

#### projects
- **id**: Primary key, auto-increment
- **title**: Project name
- **description**: Project description
- **technologies**: JSON array of tech stack
- **github_url**: Repository URL
- **demo_url**: Live demo URL
- **status**: Project status
- **impact**: Business impact metrics
- **created_at**: Project creation date
- **updated_at**: Last modification date

#### chat_sessions
- **id**: Primary key, auto-increment
- **session_id**: Unique session identifier
- **visitor_name**: Chat participant name
- **visitor_email**: Participant email
- **start_time**: Session start timestamp
- **end_time**: Session end timestamp
- **status**: Session status

#### chat_messages
- **id**: Primary key, auto-increment
- **session_id**: Foreign key to chat_sessions
- **sender**: Message sender identifier
- **message**: Message content
- **timestamp**: Message timestamp
- **read_status**: Message read indicator

## Development Guidelines

### Code Standards
- Use functional React components with hooks
- Implement proper error handling and validation
- Follow ESLint configuration for code quality
- Write descriptive commit messages
- Maintain consistent code formatting

### Component Development
- Create reusable, modular components
- Implement proper prop validation
- Use React Context for global state management
- Optimize for performance with React.memo when needed
- Ensure accessibility compliance

### Styling Guidelines
- Use CSS custom properties for theming
- Implement mobile-first responsive design
- Utilize modern CSS features (Grid, Flexbox, backdrop-filter)
- Maintain consistent design system
- Optimize for cross-browser compatibility

### API Development
- Implement proper error handling and status codes
- Use middleware for common functionality
- Validate input data and sanitize outputs
- Implement rate limiting for API endpoints
- Document all API endpoints thoroughly

## Deployment

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy to hosting service (Netlify, Vercel, etc.)
3. Configure environment variables for production
4. Set up custom domain and SSL certificate

### Backend Deployment
1. Prepare production environment
2. Install dependencies: `npm install --production`
3. Run database migrations: `npm run migrate`
4. Configure environment variables
5. Start production server: `npm start`
6. Set up process management (PM2, systemd)
7. Configure reverse proxy (Nginx, Apache)

### Database Setup
1. Create production database
2. Run migration scripts
3. Set up backup procedures
4. Configure database monitoring

## Troubleshooting

### Common Issues

#### Frontend Issues
- **Build Errors**: Check for dependency conflicts and version compatibility
- **Routing Problems**: Verify React Router configuration and route definitions
- **API Connection**: Confirm backend URL configuration and CORS settings
- **Styling Issues**: Check CSS import paths and browser compatibility

#### Backend Issues
- **Server Startup**: Verify port availability and environment configuration
- **Database Connection**: Check database file permissions and path
- **WebSocket Problems**: Confirm WebSocket server configuration and client connection
- **API Errors**: Review request validation and error handling middleware

#### Live Chat Issues
- **Connection Failures**: Check WebSocket server status and client configuration
- **Message Delivery**: Verify message handling and database storage
- **Timeout Problems**: Review auto-timeout logic and timer implementation
- **Notification Issues**: Confirm APNS configuration and device registration

### Performance Optimization
- Implement code splitting for reduced bundle size
- Optimize images and static assets
- Use React.lazy for component lazy loading
- Implement caching strategies for API responses
- Monitor and optimize database queries

### Security Considerations
- Implement input validation and sanitization
- Use HTTPS for all communications
- Secure API endpoints with authentication
- Implement rate limiting and DDoS protection
- Regular security audits and dependency updates

## Contributing

### Development Workflow
1. Fork the repository
2. Create feature branch: `git checkout -b feature/new-feature`
3. Make changes and test thoroughly
4. Commit with descriptive messages
5. Push to feature branch
6. Create pull request with detailed description

### Testing Guidelines
- Write unit tests for critical functionality
- Test responsive design across devices
- Validate API endpoints with various inputs
- Perform cross-browser compatibility testing
- Test WebSocket connections and error scenarios

## License and Credits

This project is developed as a professional portfolio demonstration. All code is original and designed to showcase full-stack development capabilities, modern web technologies, and professional software development practices.

For questions, suggestions, or collaboration opportunities, please refer to the contact information provided in the application.
