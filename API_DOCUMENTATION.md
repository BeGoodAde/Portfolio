# API Documentation

This document describes the REST API endpoints and WebSocket connections for the CV Portfolio application.

## Base URL

**Development**: `http://localhost:3001/api`  
**Production**: `https://your-backend-url.railway.app/api`

## Authentication

Currently, the API does not require authentication. All endpoints are publicly accessible.

---

## 📄 CV Management Endpoints

### Upload CV
Upload a PDF file for CV management.

**Endpoint**: `POST /api/cv/upload`  
**Content-Type**: `multipart/form-data`

**Request Body**:
```
cv: File (PDF only, max 10MB)
```

**Response**:
```json
{
  "message": "CV uploaded successfully",
  "filename": "cv-1699123456789.pdf",
  "path": "/uploads/cv-1699123456789.pdf"
}
```

**Error Responses**:
```json
{
  "error": "No file uploaded"
}
```

### Get CV List
Retrieve list of uploaded CVs.

**Endpoint**: `GET /api/cv/list`

**Response**:
```json
{
  "files": [
    {
      "filename": "cv-1699123456789.pdf",
      "path": "/uploads/cv-1699123456789.pdf",
      "uploadDate": "2025-08-06T10:30:00.000Z"
    }
  ]
}
```

### Download CV
Download a specific CV file.

**Endpoint**: `GET /api/cv/download/:filename`

**Parameters**:
- `filename`: Name of the CV file

**Response**: File download

---

## 🖼️ Image Management Endpoints

### Upload Profile Image
Upload a profile image for display on the homepage.

**Endpoint**: `POST /api/upload/profile`  
**Content-Type**: `multipart/form-data`

**Request Body**:
```
profileImage: File (JPEG, PNG, GIF, max 5MB)
```

**Response**:
```json
{
  "message": "Profile image uploaded successfully",
  "filename": "profile-1699123456789.jpg",
  "path": "/uploads/profile-1699123456789.jpg",
  "url": "http://localhost:3001/uploads/profile-1699123456789.jpg"
}
```

**Error Responses**:
```json
{
  "error": "Invalid file type. Only JPEG, PNG, and GIF are allowed."
}
```

### Get Profile Image
Retrieve the current profile image.

**Endpoint**: `GET /api/profile/image`

**Response**:
```json
{
  "profileImage": {
    "filename": "profile-1699123456789.jpg",
    "url": "http://localhost:3001/uploads/profile-1699123456789.jpg"
  }
}
```

---

## 📞 Contact Endpoints

### Submit Contact Form
Submit a contact form message.

**Endpoint**: `POST /api/contact`  
**Content-Type**: `application/json`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Portfolio Inquiry",
  "message": "Hello, I'm interested in your work..."
}
```

**Response**:
```json
{
  "message": "Contact form submitted successfully",
  "id": "contact-1699123456789"
}
```

**Validation Rules**:
- `name`: Required, 2-100 characters
- `email`: Required, valid email format
- `subject`: Required, 5-200 characters
- `message`: Required, 10-2000 characters

---

## 🐙 GitHub Integration Endpoints

### Get GitHub Profile
Retrieve GitHub profile information.

**Endpoint**: `GET /api/github/profile/:username`

**Parameters**:
- `username`: GitHub username

**Response**:
```json
{
  "login": "BeGoodAde",
  "name": "Adelaja Israel Bolarinwa",
  "bio": "Full Stack Developer",
  "public_repos": 25,
  "followers": 100,
  "following": 50,
  "avatar_url": "https://github.com/avatar.jpg"
}
```

### Get GitHub Repositories
Retrieve public repositories for a GitHub user.

**Endpoint**: `GET /api/github/repos/:username`

**Parameters**:
- `username`: GitHub username

**Query Parameters**:
- `sort`: Sort by (created, updated, pushed, full_name)
- `direction`: Sort direction (asc, desc)
- `per_page`: Results per page (max 100)

**Response**:
```json
{
  "repositories": [
    {
      "name": "cv-portfolio",
      "description": "Professional CV Portfolio with React",
      "html_url": "https://github.com/BeGoodAde/cv-portfolio",
      "language": "JavaScript",
      "stargazers_count": 5,
      "forks_count": 2,
      "updated_at": "2025-08-06T10:30:00Z"
    }
  ]
}
```

---

## 🔔 Notifications Endpoints

### Get Notifications
Retrieve system notifications.

**Endpoint**: `GET /api/notifications`

**Response**:
```json
{
  "notifications": [
    {
      "id": "notif-1699123456789",
      "type": "info",
      "title": "Welcome",
      "message": "Welcome to the CV Portfolio!",
      "timestamp": "2025-08-06T10:30:00.000Z",
      "read": false
    }
  ]
}
```

### Mark Notification as Read
Mark a specific notification as read.

**Endpoint**: `PUT /api/notifications/:id/read`

**Parameters**:
- `id`: Notification ID

**Response**:
```json
{
  "message": "Notification marked as read"
}
```

---

## 🚀 Projects Endpoints

### Get Projects
Retrieve portfolio projects.

**Endpoint**: `GET /api/projects`

**Response**:
```json
{
  "projects": [
    {
      "id": "proj-1699123456789",
      "title": "CV Portfolio",
      "description": "Professional portfolio with React and Node.js",
      "technologies": ["React", "Node.js", "Express"],
      "github_url": "https://github.com/BeGoodAde/cv-portfolio",
      "live_url": "https://begoodade.netlify.app",
      "image_url": "/uploads/project-screenshot.jpg",
      "featured": true,
      "created_at": "2025-08-06T10:30:00.000Z"
    }
  ]
}
```

### Get Project Details
Retrieve detailed information about a specific project.

**Endpoint**: `GET /api/projects/:id`

**Parameters**:
- `id`: Project ID

**Response**:
```json
{
  "project": {
    "id": "proj-1699123456789",
    "title": "CV Portfolio",
    "description": "Professional portfolio application",
    "long_description": "Detailed project description...",
    "technologies": ["React", "Node.js", "Express", "SQLite"],
    "features": ["Image Upload", "Live Chat", "CV Management"],
    "github_url": "https://github.com/BeGoodAde/cv-portfolio",
    "live_url": "https://begoodade.netlify.app",
    "images": [
      "/uploads/project-screenshot-1.jpg",
      "/uploads/project-screenshot-2.jpg"
    ],
    "created_at": "2025-08-06T10:30:00.000Z",
    "updated_at": "2025-08-06T10:30:00.000Z"
  }
}
```

---

## 💬 WebSocket Chat System

### Connection
Connect to the WebSocket server for real-time chat.

**URL**: `ws://localhost:3002` (development)  
**URL**: `wss://your-backend-url.railway.app` (production)

### Events

#### Client to Server

**Join Chat**:
```json
{
  "type": "join",
  "username": "John Doe",
  "room": "general"
}
```

**Send Message**:
```json
{
  "type": "message",
  "content": "Hello everyone!",
  "room": "general"
}
```

**Leave Chat**:
```json
{
  "type": "leave",
  "room": "general"
}
```

#### Server to Client

**User Joined**:
```json
{
  "type": "user_joined",
  "username": "John Doe",
  "timestamp": "2025-08-06T10:30:00.000Z"
}
```

**New Message**:
```json
{
  "type": "message",
  "username": "John Doe",
  "content": "Hello everyone!",
  "timestamp": "2025-08-06T10:30:00.000Z",
  "room": "general"
}
```

**User Left**:
```json
{
  "type": "user_left",
  "username": "John Doe",
  "timestamp": "2025-08-06T10:30:00.000Z"
}
```

**Error**:
```json
{
  "type": "error",
  "message": "Invalid message format",
  "timestamp": "2025-08-06T10:30:00.000Z"
}
```

---

## 🔒 Security Features

### Rate Limiting
- **Global**: 100 requests per 15 minutes per IP
- **File Upload**: 10 uploads per hour per IP
- **Contact Form**: 5 submissions per hour per IP

### File Upload Security
- **File Type Validation**: Only allowed file types accepted
- **File Size Limits**: 
  - Images: 5MB maximum
  - PDFs: 10MB maximum
- **Path Protection**: Prevents directory traversal attacks
- **Virus Scanning**: Basic file content validation

### CORS Configuration
- **Allowed Origins**: Configurable via environment variables
- **Allowed Methods**: GET, POST, PUT, DELETE, OPTIONS
- **Allowed Headers**: Content-Type, Authorization

---

## 📊 Error Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Authentication required |
| 403 | Forbidden - Access denied |
| 404 | Not Found - Resource not found |
| 413 | Payload Too Large - File too large |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error |

## 🛠️ Development Notes

### Testing APIs
Use tools like Postman or curl to test the API endpoints:

```bash
# Upload profile image
curl -X POST -F "profileImage=@/path/to/image.jpg" http://localhost:3001/api/upload/profile

# Submit contact form
curl -X POST -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","subject":"Test","message":"Hello"}' \
  http://localhost:3001/api/contact

# Get GitHub profile
curl http://localhost:3001/api/github/profile/BeGoodAde
```

### Environment Variables
Set these in your backend `.env` file:
- `PORT`: Server port (default: 3001)
- `ALLOWED_ORIGINS`: Comma-separated list of allowed origins
- `DATABASE_URL`: Database connection string

---

For more information about the API, check the source code in the `backend/routes/` directory.
