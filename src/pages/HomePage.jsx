import React from 'react'
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  Stack
} from '@mui/material'
import { Link } from 'react-router-dom'
import DownloadIcon from '@mui/icons-material/Download'
import WorkIcon from '@mui/icons-material/Work'
import CodeIcon from '@mui/icons-material/Code'
import ContactMailIcon from '@mui/icons-material/ContactMail'
import { motion } from 'framer-motion'

const HomePage = () => {
  const skills = [
    'React.js', 'Node.js', 'PostgreSQL', 'JavaScript', 'TypeScript',
    'Express.js', 'Material-UI', 'Git', 'AWS', 'Docker'
  ]

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Hero Section */}
      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        sx={{
          textAlign: 'center',
          py: 8,
          mb: 6
        }}
      >
        <Avatar
          sx={{
            width: 150,
            height: 150,
            mx: 'auto',
            mb: 3,
            fontSize: '4rem'
          }}
        >
          👋
        </Avatar>
        
        <Typography
          variant="h1"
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
          Welcome to My Portfolio
        </Typography>
        
        <Typography variant="h5" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
          Full Stack Developer passionate about creating modern web applications
          with seamless user experiences and robust backend systems.
        </Typography>

        <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 4 }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<DownloadIcon />}
            component={Link}
            to="/cv"
          >
            View CV
          </Button>
          <Button
            variant="outlined"
            size="large"
            startIcon={<WorkIcon />}
            component={Link}
            to="/projects"
          >
            See Projects
          </Button>
          <Button
            variant="text"
            size="large"
            startIcon={<ContactMailIcon />}
            component={Link}
            to="/contact"
          >
            Get in Touch
          </Button>
        </Stack>

        {/* Skills */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Technologies I Work With
          </Typography>
          <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap" gap={1}>
            {skills.map((skill) => (
              <Chip
                key={skill}
                label={skill}
                variant="outlined"
                color="primary"
                sx={{ m: 0.5 }}
              />
            ))}
          </Stack>
        </Box>
      </Box>

      {/* Feature Cards */}
      <Grid container spacing={4} sx={{ mb: 6 }}>
        <Grid item xs={12} md={4}>
          <Card
            component={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            sx={{ height: '100%' }}
          >
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <CodeIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" sx={{ mb: 2 }}>
                GitHub Integration
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Automatically synced with my GitHub repositories to showcase
                real projects with live statistics and contribution data.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card
            component={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            sx={{ height: '100%' }}
          >
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <WorkIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" sx={{ mb: 2 }}>
                Professional CV
              </Typography>
              <Typography variant="body2" color="text.secondary">
                View and download my complete CV with detailed work experience,
                education, and professional achievements.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card
            component={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            sx={{ height: '100%' }}
          >
            <CardContent sx={{ textAlign: 'center', p: 3 }}>
              <ContactMailIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" sx={{ mb: 2 }}>
                Let's Connect
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Interested in collaborating? Get in touch through the contact
                form or connect with me on social platforms.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  )
}

export default HomePage
