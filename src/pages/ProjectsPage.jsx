import React, { useContext, useEffect, useState } from 'react'
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
  Chip,
  Avatar,
  CircularProgress,
  Alert
} from '@mui/material'
import { Link } from 'react-router-dom'
import GitHubIcon from '@mui/icons-material/GitHub'
import LaunchIcon from '@mui/icons-material/Launch'
import StarIcon from '@mui/icons-material/Star'
import ForkLeftIcon from '@mui/icons-material/ForkLeft'
import { ProjectContext } from '../contexts/ProjectContext'
import { motion } from 'framer-motion'

const ProjectsPage = () => {
  const { projects, loading, error, fetchGitHubRepos } = useContext(ProjectContext)
  const [localProjects] = useState([
    {
      id: 'portfolio',
      name: 'CV Portfolio Website',
      description: 'A modern, responsive portfolio website built with React.js and Material-UI, featuring GitHub integration and PostgreSQL backend.',
      technologies: ['React.js', 'Material-UI', 'Node.js', 'PostgreSQL', 'GitHub API'],
      demoUrl: null,
      githubUrl: 'https://github.com/yourusername/portfolio',
      featured: true
    }
  ])

  useEffect(() => {
    fetchGitHubRepos()
  }, [fetchGitHubRepos])

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading projects from GitHub...
        </Typography>
      </Container>
    )
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning" sx={{ mb: 4 }}>
          {error}
        </Alert>
        <Typography variant="h4" sx={{ mb: 4 }}>
          Featured Projects
        </Typography>
        <ProjectGrid projects={localProjects} />
      </Container>
    )
  }

  const allProjects = [...localProjects, ...projects]

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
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
          My Projects
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          A showcase of my work, automatically synced with my GitHub repositories
          and featuring detailed project information.
        </Typography>
      </Box>

      {allProjects.length > 0 ? (
        <ProjectGrid projects={allProjects} />
      ) : (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            No projects found. Check back soon!
          </Typography>
        </Box>
      )}
    </Container>
  )
}

const ProjectGrid = ({ projects }) => {
  return (
    <Grid container spacing={4}>
      {projects.map((project, index) => (
        <Grid item xs={12} md={6} lg={4} key={project.id}>
          <ProjectCard project={project} index={index} />
        </Grid>
      ))}
    </Grid>
  )
}

const ProjectCard = ({ project, index }) => {
  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        border: project.featured ? '2px solid' : '1px solid',
        borderColor: project.featured ? 'primary.main' : 'divider'
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
            <GitHubIcon />
          </Avatar>
          <Box>
            <Typography variant="h6" component="h3">
              {project.name}
              {project.featured && (
                <Chip
                  label="Featured"
                  size="small"
                  color="primary"
                  sx={{ ml: 1 }}
                />
              )}
            </Typography>
            {project.stargazers_count !== undefined && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <StarIcon fontSize="small" color="action" />
                <Typography variant="caption">
                  {project.stargazers_count}
                </Typography>
                <ForkLeftIcon fontSize="small" color="action" />
                <Typography variant="caption">
                  {project.forks_count}
                </Typography>
              </Box>
            )}
          </Box>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {project.description}
        </Typography>

        {/* Technologies */}
        <Box sx={{ mb: 2 }}>
          {(project.technologies || [project.language]).filter(Boolean).map((tech) => (
            <Chip
              key={tech}
              label={tech}
              size="small"
              variant="outlined"
              sx={{ mr: 0.5, mb: 0.5 }}
            />
          ))}
        </Box>

        {/* Updated date for GitHub repos */}
        {project.updated_at && (
          <Typography variant="caption" color="text.secondary">
            Updated: {new Date(project.updated_at).toLocaleDateString()}
          </Typography>
        )}
      </CardContent>

      <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
        <Button
          size="small"
          startIcon={<GitHubIcon />}
          href={project.html_url || project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Code
        </Button>
        
        {(project.homepage || project.demoUrl) && (
          <Button
            size="small"
            startIcon={<LaunchIcon />}
            href={project.homepage || project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Demo
          </Button>
        )}
        
        <Button
          size="small"
          component={Link}
          to={`/projects/${project.id}`}
        >
          Details
        </Button>
      </CardActions>
    </Card>
  )
}

export default ProjectsPage
