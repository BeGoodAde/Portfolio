import React, { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Container,
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Avatar,
  Stack,
  Divider,
  Alert
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import GitHubIcon from '@mui/icons-material/GitHub'
import LaunchIcon from '@mui/icons-material/Launch'
import StarIcon from '@mui/icons-material/Star'
import ForkLeftIcon from '@mui/icons-material/ForkLeft'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import { ProjectContext } from '../contexts/ProjectContext'
import { motion } from 'framer-motion'

const ProjectDetailsPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getProjectById } = useContext(ProjectContext)
  const [project, setProject] = useState(null)

  useEffect(() => {
    const foundProject = getProjectById(id)
    if (foundProject) {
      setProject(foundProject)
    } else {
      // If project not found in context, create a placeholder
      setProject({
        id: id,
        name: 'Project Not Found',
        description: 'This project could not be loaded.',
        notFound: true
      })
    }
  }, [id, getProjectById])

  if (!project) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h6">Loading project details...</Typography>
      </Container>
    )
  }

  if (project.notFound) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/projects')}
          sx={{ mb: 3 }}
        >
          Back to Projects
        </Button>
        <Alert severity="warning">
          Project not found. Please check the URL or return to the projects page.
        </Alert>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Back Button */}
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/projects')}
        sx={{ mb: 3 }}
        component={motion.div}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        Back to Projects
      </Button>

      {/* Project Header */}
      <Card
        component={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        sx={{ mb: 4 }}
      >
        <CardContent sx={{ p: 4 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item>
              <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.main' }}>
                <GitHubIcon sx={{ fontSize: 40 }} />
              </Avatar>
            </Grid>
            <Grid item xs>
              <Typography variant="h3" component="h1" sx={{ mb: 1 }}>
                {project.name}
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                {project.full_name || project.name}
              </Typography>
              
              {/* Project Stats */}
              {(project.stargazers_count !== undefined || project.forks_count !== undefined) && (
                <Stack direction="row" spacing={3} sx={{ mb: 2 }}>
                  {project.stargazers_count !== undefined && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <StarIcon fontSize="small" color="action" />
                      <Typography variant="body2">
                        {project.stargazers_count} stars
                      </Typography>
                    </Box>
                  )}
                  {project.forks_count !== undefined && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <ForkLeftIcon fontSize="small" color="action" />
                      <Typography variant="body2">
                        {project.forks_count} forks
                      </Typography>
                    </Box>
                  )}
                  {project.created_at && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <CalendarTodayIcon fontSize="small" color="action" />
                      <Typography variant="body2">
                        Created {new Date(project.created_at).toLocaleDateString()}
                      </Typography>
                    </Box>
                  )}
                </Stack>
              )}

              {/* Action Buttons */}
              <Stack direction="row" spacing={2}>
                <Button
                  variant="contained"
                  startIcon={<GitHubIcon />}
                  href={project.html_url || project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Code
                </Button>
                {(project.homepage || project.demoUrl) && (
                  <Button
                    variant="outlined"
                    startIcon={<LaunchIcon />}
                    href={project.homepage || project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </Button>
                )}
              </Stack>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Grid container spacing={4}>
        {/* Main Content */}
        <Grid item xs={12} md={8}>
          <Card
            component={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" sx={{ mb: 3 }}>
                About This Project
              </Typography>
              
              <Typography variant="body1" paragraph>
                {project.description || 'No description available for this project.'}
              </Typography>

              {/* Features Section */}
              <Typography variant="h6" sx={{ mb: 2, mt: 4 }}>
                Key Features
              </Typography>
              <Typography variant="body1" paragraph>
                • Modern and responsive design
              </Typography>
              <Typography variant="body1" paragraph>
                • Built with best practices and clean code
              </Typography>
              <Typography variant="body1" paragraph>
                • Optimized for performance and accessibility
              </Typography>
              <Typography variant="body1" paragraph>
                • Comprehensive documentation and testing
              </Typography>

              {/* Tech Stack */}
              <Divider sx={{ my: 3 }} />
              <Typography variant="h6" sx={{ mb: 2 }}>
                Technologies Used
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                {(project.technologies || [project.language]).filter(Boolean).map((tech) => (
                  <Chip
                    key={tech}
                    label={tech}
                    variant="outlined"
                    color="primary"
                  />
                ))}
                {project.topics?.map((topic) => (
                  <Chip
                    key={topic}
                    label={topic}
                    variant="outlined"
                    size="small"
                  />
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          <Stack spacing={3}>
            {/* Project Info */}
            <Card
              component={motion.div}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Project Information
                </Typography>
                
                {project.language && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Primary Language
                    </Typography>
                    <Typography variant="body2">
                      {project.language}
                    </Typography>
                  </Box>
                )}

                {project.updated_at && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Last Updated
                    </Typography>
                    <Typography variant="body2">
                      {new Date(project.updated_at).toLocaleDateString()}
                    </Typography>
                  </Box>
                )}

                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Repository
                  </Typography>
                  <Typography variant="body2">
                    Public Repository
                  </Typography>
                </Box>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card
              component={motion.div}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Quick Links
                </Typography>
                
                <Stack spacing={1}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<GitHubIcon />}
                    href={project.html_url || project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source Code
                  </Button>
                  {(project.homepage || project.demoUrl) && (
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<LaunchIcon />}
                      href={project.homepage || project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                    </Button>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Container>
  )
}

export default ProjectDetailsPage
