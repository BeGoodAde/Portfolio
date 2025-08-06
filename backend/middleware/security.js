const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// Security configuration
const securityConfig = {
  // Helmet security headers
  helmet: helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        scriptSrc: ["'self'"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'", "ws:", "wss:"],
        fontSrc: ["'self'", "https:"],
        objectSrc: ["'none'"],
        mediaSrc: ["'self'"],
        frameSrc: ["'none'"],
      },
    },
    crossOriginEmbedderPolicy: false,
  }),

  // Rate limiting configurations
  generalLimiter: rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: {
      error: 'Too many requests from this IP, please try again later.',
      retryAfter: '15 minutes'
    },
    standardHeaders: true,
    legacyHeaders: false,
  }),

  // Stricter rate limiting for sensitive endpoints
  strictLimiter: rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // Limit each IP to 10 requests per windowMs for sensitive operations
    message: {
      error: 'Too many requests to sensitive endpoint, please try again later.',
      retryAfter: '15 minutes'
    },
    standardHeaders: true,
    legacyHeaders: false,
  }),

  // Contact form specific rate limiting
  contactLimiter: rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 5, // Limit each IP to 5 contact form submissions per hour
    message: {
      error: 'Too many contact form submissions, please try again later.',
      retryAfter: '1 hour'
    },
    standardHeaders: true,
    legacyHeaders: false,
  })
};

// Security middleware function
const applySecurity = (app) => {
  // Apply helmet security headers
  app.use(securityConfig.helmet);
  
  // Apply general rate limiting
  app.use(securityConfig.generalLimiter);
  
  // Trust proxy if behind reverse proxy (for rate limiting)
  app.set('trust proxy', 1);
  
  return securityConfig;
};

module.exports = {
  securityConfig,
  applySecurity
};
