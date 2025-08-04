const express = require('express')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const db = require('../config/database')

const router = express.Router()

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/cv'
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true })
    }
    cb(null, uploadDir)
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now()
    const ext = path.extname(file.originalname)
    cb(null, `cv_${timestamp}${ext}`)
  }
})

const upload = multer({
  storage,
  limits: {
    fileSize: process.env.MAX_FILE_SIZE || 10485760 // 10MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true)
    } else {
      cb(new Error('Only PDF files are allowed'), false)
    }
  }
})

// GET /api/cv - Get current CV
router.get('/', async (req, res) => {
  try {
    const cv = await db('cvs')
      .where({ is_active: true })
      .orderBy('uploaded_at', 'desc')
      .first()

    if (!cv) {
      return res.status(404).json({
        success: false,
        message: 'No CV found'
      })
    }

    res.json({
      success: true,
      data: cv
    })
  } catch (error) {
    console.error('Error fetching CV:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch CV'
    })
  }
})

// POST /api/cv/upload - Upload new CV
router.post('/upload', upload.single('cv'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      })
    }

    // Deactivate previous CVs
    await db('cvs').update({ is_active: false })

    // Insert new CV record
    const [newCV] = await db('cvs')
      .insert({
        filename: req.file.filename,
        original_name: req.file.originalname,
        file_path: req.file.path,
        file_size: req.file.size,
        mime_type: req.file.mimetype,
        is_active: true,
        uploaded_at: db.fn.now()
      })
      .returning('*')

    res.status(201).json({
      success: true,
      message: 'CV uploaded successfully',
      data: newCV
    })
  } catch (error) {
    console.error('Error uploading CV:', error)
    
    // Clean up uploaded file if database operation fails
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path)
    }

    res.status(500).json({
      success: false,
      message: 'Failed to upload CV'
    })
  }
})

// GET /api/cv/download/:id - Download CV
router.get('/download/:id', async (req, res) => {
  try {
    const cv = await db('cvs')
      .where({ id: req.params.id })
      .first()

    if (!cv) {
      return res.status(404).json({
        success: false,
        message: 'CV not found'
      })
    }

    if (!fs.existsSync(cv.file_path)) {
      return res.status(404).json({
        success: false,
        message: 'CV file not found on server'
      })
    }

    res.download(cv.file_path, cv.original_name)
  } catch (error) {
    console.error('Error downloading CV:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to download CV'
    })
  }
})

// DELETE /api/cv/:id - Delete CV
router.delete('/:id', async (req, res) => {
  try {
    const cv = await db('cvs')
      .where({ id: req.params.id })
      .first()

    if (!cv) {
      return res.status(404).json({
        success: false,
        message: 'CV not found'
      })
    }

    // Delete file from filesystem
    if (fs.existsSync(cv.file_path)) {
      fs.unlinkSync(cv.file_path)
    }

    // Delete from database
    await db('cvs').where({ id: req.params.id }).del()

    res.json({
      success: true,
      message: 'CV deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting CV:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to delete CV'
    })
  }
})

module.exports = router
