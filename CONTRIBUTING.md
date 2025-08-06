# Contributing to CV Portfolio

Thank you for your interest in contributing to the CV Portfolio project! This document provides guidelines and instructions for contributors.

## 🤝 How to Contribute

### Reporting Issues
- Use the GitHub Issues tab to report bugs
- Provide detailed information about the issue
- Include steps to reproduce the problem
- Mention your browser and operating system

### Suggesting Features
- Open an issue with the "enhancement" label
- Describe the feature and its benefits
- Discuss implementation ideas if you have them

### Making Changes
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test thoroughly
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to your branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 🛠️ Development Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation
```bash
# Clone your fork
git clone https://github.com/YOUR-USERNAME/cv-portfolio.git
cd cv-portfolio

# Install dependencies
npm install
cd backend && npm install

# Start development servers
npm run dev  # Frontend
cd backend && npm run dev  # Backend
```

## 📝 Code Style

### JavaScript/React
- Use ES6+ features
- Follow React hooks patterns
- Use meaningful variable names
- Add comments for complex logic
- Use Prettier for formatting

### File Structure
- Components in `src/components/`
- Pages in `src/pages/`
- Contexts in `src/contexts/`
- Services in `src/services/`
- Backend routes in `backend/routes/`

## 🧪 Testing

### Frontend Testing
```bash
npm test
```

### Backend Testing
```bash
cd backend
npm test
```

### Manual Testing Checklist
- [ ] Image upload (drag, drop, paste)
- [ ] Profile display on homepage
- [ ] CV upload and preview
- [ ] Live chat functionality
- [ ] Mobile responsiveness
- [ ] Cross-browser compatibility

## 📚 Documentation

When adding features:
- Update README.md if needed
- Add inline code comments
- Update API documentation
- Add examples where helpful

## 🔒 Security

### Reporting Security Issues
- Email security issues privately
- Don't open public issues for security vulnerabilities
- Provide detailed information about the issue

### Security Guidelines
- Validate all user inputs
- Use HTTPS in production
- Keep dependencies updated
- Follow OWASP guidelines

## 📋 Pull Request Process

1. **Update Documentation**: Ensure any new features are documented
2. **Add Tests**: Include tests for new functionality
3. **Check Dependencies**: Update package.json if needed
4. **Review Code**: Self-review your code before submitting
5. **Clean Commits**: Use clear, descriptive commit messages

### Pull Request Template
```
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests pass locally
- [ ] Manual testing completed
- [ ] Cross-browser testing done

## Screenshots (if applicable)
Add screenshots for UI changes
```

## 🎯 Project Goals

This CV Portfolio aims to:
- Provide a professional portfolio template
- Demonstrate modern web development practices
- Offer real-time communication features
- Maintain high code quality standards
- Support easy customization

## 📞 Getting Help

- Check existing issues and documentation first
- Join discussions in Issues
- Follow coding standards
- Be respectful and constructive

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing! 🎉
