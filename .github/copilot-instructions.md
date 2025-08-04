# Copilot Instructions for CV Portfolio Project

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview
This is a full-stack CV and Project Portfolio web application with the following key features:

### Frontend (React.js with Vite)
- Modern React application using functional components and hooks
- Material-UI for consistent, professional styling
- React Router for navigation between portfolio sections
- PDF viewer for CV display
- File upload components for CV management
- GitHub API integration for project showcase
- Responsive design for all device types

### Backend (Node.js/Express)
- RESTful API endpoints for CV, projects, and contact management
- PostgreSQL database integration for structured data storage
- GitHub API integration for repository data fetching
- File upload handling with cloud storage integration
- User authentication and authorization

### Database Schema (PostgreSQL)
- Users table for authentication
- Projects table for portfolio projects
- CVs table for uploaded CV files
- Contact_submissions table for contact form data

### GitHub Integration
- Fetch user repositories automatically
- Display repository statistics and information
- Show commit activity and project contributions
- Connect portfolio projects with GitHub repositories

## Coding Guidelines
- Use ES6+ JavaScript features and modern React patterns
- Implement proper error handling and loading states
- Follow Material-UI design principles for consistency
- Use async/await for API calls and database operations
- Implement proper validation for all user inputs
- Follow REST API conventions for backend endpoints
- Use environment variables for sensitive configuration
- Implement proper logging and monitoring

## File Structure
- `/src/components/` - Reusable React components
- `/src/pages/` - Page-level components
- `/src/services/` - API service functions
- `/src/contexts/` - React Context providers
- `/src/hooks/` - Custom React hooks
- `/backend/` - Express.js server code
- `/backend/models/` - Database models
- `/backend/routes/` - API route handlers
- `/backend/middleware/` - Custom middleware functions

Always prioritize user experience, performance, and security in your code suggestions.
