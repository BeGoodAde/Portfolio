import express from 'express';
const router = express.Router();

// Submit contact form
router.post('/', (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    
    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ 
        error: 'All fields are required' 
      });
    }
    
    // Here you would typically save to database
    console.log('Contact form submission:', { name, email, subject, message });
    
    res.status(201).json({ 
      message: 'Contact form submitted successfully',
      id: Date.now()
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ 
      error: 'Failed to submit contact form' 
    });
  }
});

// Get contact submissions (admin only)
router.get('/', (req, res) => {
  res.json([
    {
      id: 1,
      name: 'Sample Contact',
      email: 'sample@example.com',
      subject: 'Inquiry',
      message: 'Sample message',
      created_at: new Date().toISOString()
    }
  ]);
});

export default router;
