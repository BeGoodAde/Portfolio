import express from 'express';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadsDir = path.join(__dirname, '..', 'uploads');
    // Create uploads directory if it doesn't exist
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    // Generate unique filename with timestamp
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const fileExtension = path.extname(file.originalname);
    const baseName = file.fieldname === 'profileImage' ? 'profile' : 'cv';
    cb(null, baseName + '-' + uniqueSuffix + fileExtension);
  }
});

// File filter for images and PDFs
const fileFilter = (req, file, cb) => {
  if (file.fieldname === 'profileImage') {
    // Accept only image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed for profile pictures'), false);
    }
  } else if (file.fieldname === 'cvFile') {
    // Accept only PDF files
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed for CV uploads'), false);
    }
  } else {
    cb(new Error('Invalid field name'), false);
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

// Get CV data
router.get('/', (req, res) => {
  const cvData = {
    personal: {
      name: 'Adelaja Isreal Bolarinwa',
      title: 'Full-Stack Developer & IoT Specialist',
      email: 'bolarinwalaja@gmail.com',
      location: 'Available for Remote Work',
      summary: 'Passionate full-stack developer with 5+ years of experience in modern web technologies and IoT solutions.'
    },
    experience: [
      {
        title: 'Full-Stack Developer',
        company: 'Freelance',
        period: '2019 - Present',
        description: 'Developing modern web applications and IoT solutions for various clients.'
      }
    ],
    skills: [
      'React.js', 'Node.js', 'JavaScript', 'TypeScript', 'Python',
      'PostgreSQL', 'SQLite', 'AWS', 'Docker', 'Raspberry Pi'
    ],
    education: [
      {
        degree: 'Computer Science',
        institution: 'University',
        year: '2018'
      }
    ]
  };
  
  res.json(cvData);
});

// Upload profile image
router.post('/upload/image', upload.single('profileImage'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No image file provided'
      });
    }

    res.json({
      success: true,
      message: 'Profile image uploaded successfully',
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      url: `/uploads/${req.file.filename}`
    });
  } catch (error) {
    console.error('Error uploading profile image:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to upload profile image'
    });
  }
});

// Upload CV file
router.post('/upload/cv', upload.single('cvFile'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No CV file provided'
      });
    }

    res.json({
      success: true,
      message: 'CV file uploaded successfully',
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      url: `/uploads/${req.file.filename}`
    });
  } catch (error) {
    console.error('Error uploading CV file:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to upload CV file'
    });
  }
});

// Delete CV file
router.delete('/file/:filename', (req, res) => {
  try {
    const { filename } = req.params;
    const uploadsDir = path.join(__dirname, '..', 'uploads');
    const filePath = path.join(uploadsDir, filename);

    // Security check - ensure file is in uploads directory
    if (!filePath.startsWith(uploadsDir)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid file path' 
      });
    }

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ 
        success: false, 
        error: 'File not found' 
      });
    }

    // Delete the file
    fs.unlinkSync(filePath);
    
    res.json({ 
      success: true, 
      message: 'CV file deleted successfully' 
    });
  } catch (error) {
    console.error('Error deleting CV file:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to delete CV file' 
    });
  }
});

// Delete profile image
router.delete('/image/:filename', (req, res) => {
  try {
    const { filename } = req.params;
    const uploadsDir = path.join(__dirname, '..', 'uploads');
    const filePath = path.join(uploadsDir, filename);

    // Security check - ensure file is in uploads directory
    if (!filePath.startsWith(uploadsDir)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid file path' 
      });
    }

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ 
        success: false, 
        error: 'Image not found' 
      });
    }

    // Delete the file
    fs.unlinkSync(filePath);
    
    res.json({ 
      success: true, 
      message: 'Profile image deleted successfully' 
    });
  } catch (error) {
    console.error('Error deleting profile image:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to delete profile image' 
    });
  }
});

// Clear all CV data (reset to default)
router.delete('/all', (req, res) => {
  try {
    const uploadsDir = path.join(__dirname, '..', 'uploads');
    
    // Get list of CV and image files
    if (fs.existsSync(uploadsDir)) {
      const files = fs.readdirSync(uploadsDir);
      const deletedFiles = [];
      
      files.forEach(file => {
        const filePath = path.join(uploadsDir, file);
        // Only delete PDF and image files
        if (file.endsWith('.pdf') || 
            file.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
          fs.unlinkSync(filePath);
          deletedFiles.push(file);
        }
      });
      
      res.json({ 
        success: true, 
        message: 'All CV data cleared successfully',
        deletedFiles 
      });
    } else {
      res.json({ 
        success: true, 
        message: 'No files to delete' 
      });
    }
  } catch (error) {
    console.error('Error clearing CV data:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to clear CV data' 
    });
  }
});

export default router;
