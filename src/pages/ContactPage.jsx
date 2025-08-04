import React, { useState } from 'react'
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Alert,
  IconButton,
  Stack
} from '@mui/material'
import SendIcon from '@mui/icons-material/Send'
import EmailIcon from '@mui/icons-material/Email'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import GitHubIcon from '@mui/icons-material/GitHub'
import PhoneIcon from '@mui/icons-material/Phone'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import apiService from '../services/apiService'
import { motion } from 'framer-motion'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitStatus, setSubmitStatus] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Submit form to backend API
      await apiService.submitContact(formData)
      
      console.log('Form submitted successfully:', formData)
      setSubmitStatus({ type: 'success', message: 'Thank you! Your message has been sent successfully.' })
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error('Form submission error:', err)
      setSubmitStatus({ type: 'error', message: 'Failed to send message. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: <EmailIcon />,
      label: 'Email',
      value: 'your.email@example.com',
      href: 'mailto:your.email@example.com'
    },
    {
      icon: <PhoneIcon />,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567'
    },
    {
      icon: <LocationOnIcon />,
      label: 'Location',
      value: 'Your City, Country',
      href: null
    }
  ]

  const socialLinks = [
    {
      icon: <GitHubIcon />,
      label: 'GitHub',
      href: 'https://github.com/yourusername',
      color: '#333'
    },
    {
      icon: <LinkedInIcon />,
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/yourprofile',
      color: '#0077b5'
    },
    {
      icon: <EmailIcon />,
      label: 'Email',
      href: 'mailto:your.email@example.com',
      color: '#ea4335'
    }
  ]

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        sx={{ textAlign: 'center', mb: 6 }}
      >
        <Typography
          variant="h3"
          component="h1"
          sx={{
            mb: 2,
            background: 'linear-gradient(45deg, #1976d2, #dc004e)',
            backgroundClip: 'text',
            textFillColor: 'transparent',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          Get In Touch
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          I'm always interested in new opportunities and exciting projects.
          Let's discuss how we can work together!
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Contact Form */}
        <Grid item xs={12} md={8}>
          <Card
            component={motion.div}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" sx={{ mb: 3 }}>
                Send a Message
              </Typography>

              {submitStatus && (
                <Alert severity={submitStatus.type} sx={{ mb: 3 }}>
                  {submitStatus.message}
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Your Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Your Message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      multiline
                      rows={6}
                      variant="outlined"
                      placeholder="Tell me about your project, question, or just say hello..."
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      startIcon={<SendIcon />}
                      disabled={isSubmitting}
                      sx={{ minWidth: 150 }}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Contact Info */}
        <Grid item xs={12} md={4}>
          <Stack spacing={3}>
            {/* Contact Information */}
            <Card
              component={motion.div}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ mb: 3 }}>
                  Contact Information
                </Typography>
                
                {contactInfo.map((info, index) => (
                  <Box
                    key={index}
                    component={info.href ? 'a' : 'div'}
                    href={info.href || undefined}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      mb: 2,
                      textDecoration: 'none',
                      color: 'inherit',
                      ...(info.href && {
                        cursor: 'pointer',
                        '&:hover': { color: 'primary.main' }
                      })
                    }}
                  >
                    <Box sx={{ mr: 2, color: 'primary.main' }}>
                      {info.icon}
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">
                        {info.label}
                      </Typography>
                      <Typography variant="body2">
                        {info.value}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card
              component={motion.div}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ mb: 3 }}>
                  Connect With Me
                </Typography>
                
                <Stack direction="row" spacing={2}>
                  {socialLinks.map((link, index) => (
                    <IconButton
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: link.color,
                        border: '1px solid',
                        borderColor: 'divider',
                        '&:hover': {
                          backgroundColor: link.color,
                          color: 'white',
                          borderColor: link.color
                        }
                      }}
                    >
                      {link.icon}
                    </IconButton>
                  ))}
                </Stack>
                
                <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                  Feel free to reach out through any of these platforms!
                </Typography>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Container>
  )
}

export default ContactPage
