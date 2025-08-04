const express = require('express')
const nodemailer = require('nodemailer')
const Joi = require('joi')
const db = require('../config/database')

const router = express.Router()

// Validation schema for contact form
const contactSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().email().required(),
  subject: Joi.string().trim().min(5).max(200).required(),
  message: Joi.string().trim().min(10).max(2000).required()
})

// Configure nodemailer transporter
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  })
}

// POST /api/contact - Submit contact form
router.post('/', async (req, res) => {
  try {
    // Validate request body
    const { error, value } = contactSchema.validate(req.body)
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.details.map(detail => detail.message)
      })
    }

    const { name, email, subject, message } = value

    // Store in database
    const [submission] = await db('contact_submissions')
      .insert({
        name,
        email,
        subject,
        message,
        submitted_at: db.fn.now(),
        ip_address: req.ip,
        user_agent: req.get('User-Agent')
      })
      .returning('*')

    // Send email notification if configured
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = createTransporter()

        // Email to yourself (notification)
        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: process.env.EMAIL_USER,
          subject: `Portfolio Contact: ${subject}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #1976d2;">New Contact Form Submission</h2>
              <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Subject:</strong> ${subject}</p>
              </div>
              <div style="background: white; padding: 20px; border-left: 4px solid #1976d2;">
                <h3>Message:</h3>
                <p>${message.replace(/\n/g, '<br>')}</p>
              </div>
              <div style="margin-top: 20px; font-size: 12px; color: #666;">
                <p>Submitted: ${new Date().toLocaleString()}</p>
                <p>IP: ${req.ip}</p>
              </div>
            </div>
          `
        })

        // Auto-reply to sender
        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: email,
          subject: 'Thank you for contacting me!',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #1976d2;">Thank You for Your Message!</h2>
              <p>Hi ${name},</p>
              <p>Thank you for reaching out! I've received your message and will get back to you as soon as possible.</p>
              <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3>Your Message:</h3>
                <p><strong>Subject:</strong> ${subject}</p>
                <p>${message.replace(/\n/g, '<br>')}</p>
              </div>
              <p>Best regards,<br>Your Name</p>
            </div>
          `
        })
      } catch (emailError) {
        console.error('Email sending failed:', emailError)
        // Don't fail the request if email fails
      }
    }

    res.status(201).json({
      success: true,
      message: 'Message sent successfully! I\'ll get back to you soon.',
      data: {
        id: submission.id,
        submitted_at: submission.submitted_at
      }
    })
  } catch (error) {
    console.error('Error processing contact form:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to send message. Please try again later.'
    })
  }
})

// GET /api/contact - Get all contact submissions (admin only)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 20, status = 'all' } = req.query

    let query = db('contact_submissions')

    if (status !== 'all') {
      query = query.where('status', status)
    }

    const offset = (page - 1) * limit
    const submissions = await query
      .select('*')
      .orderBy('submitted_at', 'desc')
      .limit(limit)
      .offset(offset)

    const total = await db('contact_submissions').count('* as count').first()

    res.json({
      success: true,
      data: submissions,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: parseInt(total.count),
        pages: Math.ceil(total.count / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching contact submissions:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contact submissions'
    })
  }
})

// PUT /api/contact/:id - Update contact submission status
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { status, notes } = req.body

    const validStatuses = ['unread', 'read', 'replied', 'archived']
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be one of: ' + validStatuses.join(', ')
      })
    }

    const updateData = {}
    if (status) updateData.status = status
    if (notes !== undefined) updateData.notes = notes
    updateData.updated_at = db.fn.now()

    const [updated] = await db('contact_submissions')
      .where({ id })
      .update(updateData)
      .returning('*')

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Contact submission not found'
      })
    }

    res.json({
      success: true,
      message: 'Contact submission updated successfully',
      data: updated
    })
  } catch (error) {
    console.error('Error updating contact submission:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to update contact submission'
    })
  }
})

// DELETE /api/contact/:id - Delete contact submission
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params

    const deleted = await db('contact_submissions')
      .where({ id })
      .del()

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Contact submission not found'
      })
    }

    res.json({
      success: true,
      message: 'Contact submission deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting contact submission:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to delete contact submission'
    })
  }
})

module.exports = router
