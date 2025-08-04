import React from 'react'
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Avatar,
  LinearProgress,
  Chip,
  Stack
} from '@mui/material'
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot
} from '@mui/lab'
import WorkIcon from '@mui/icons-material/Work'
import SchoolIcon from '@mui/icons-material/School'
import CodeIcon from '@mui/icons-material/Code'
import { motion } from 'framer-motion'

const AboutPage = () => {
  const skills = [
    { name: 'JavaScript', level: 90 },
    { name: 'React.js', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'PostgreSQL', level: 75 },
    { name: 'TypeScript', level: 70 },
    { name: 'Python', level: 65 }
  ]

  const experience = [
    {
      title: 'Senior Full Stack Developer',
      company: 'Tech Company',
      period: '2022 - Present',
      description: 'Leading development of scalable web applications using React, Node.js, and PostgreSQL.',
      icon: <WorkIcon />
    },
    {
      title: 'Full Stack Developer',
      company: 'Startup Inc.',
      period: '2020 - 2022',
      description: 'Developed and maintained multiple client projects using modern web technologies.',
      icon: <WorkIcon />
    },
    {
      title: 'Computer Science Degree',
      company: 'University',
      period: '2016 - 2020',
      description: 'Bachelor of Science in Computer Science with focus on software engineering.',
      icon: <SchoolIcon />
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
          About Me
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          Passionate full-stack developer with expertise in modern web technologies
          and a love for creating innovative solutions.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Introduction */}
        <Grid item xs={12} md={6}>
          <Card
            component={motion.div}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            sx={{ height: 'fit-content' }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Avatar sx={{ width: 80, height: 80, mr: 2, fontSize: '2rem' }}>
                  👨‍💻
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ mb: 1 }}>
                    Full Stack Developer
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Building the future, one line of code at a time
                  </Typography>
                </Box>
              </Box>

              <Typography variant="body1" paragraph>
                I'm a passionate full-stack developer with over 4 years of experience
                creating modern, scalable web applications. I specialize in React.js,
                Node.js, and PostgreSQL, and I'm always eager to learn new technologies
                and tackle challenging problems.
              </Typography>

              <Typography variant="body1" paragraph>
                When I'm not coding, you can find me contributing to open-source projects,
                writing technical blog posts, or exploring the latest developments in
                web technology. I believe in writing clean, maintainable code and
                creating user experiences that make a difference.
              </Typography>

              <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                <Chip label="Problem Solver" color="primary" variant="outlined" />
                <Chip label="Team Player" color="primary" variant="outlined" />
                <Chip label="Continuous Learner" color="primary" variant="outlined" />
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Skills */}
        <Grid item xs={12} md={6}>
          <Card
            component={motion.div}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <CodeIcon sx={{ mr: 2, fontSize: 30, color: 'primary.main' }} />
                <Typography variant="h5">Technical Skills</Typography>
              </Box>

              {skills.map((skill) => (
                <Box key={skill.name} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">{skill.name}</Typography>
                    <Typography variant="body2">{skill.level}%</Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={skill.level}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: 'grey.200',
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 4,
                      }
                    }}
                  />
                </Box>
              ))}

              <Box sx={{ mt: 3 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Other Technologies
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                  {['Git', 'Docker', 'AWS', 'MongoDB', 'Express.js', 'Material-UI', 'REST APIs', 'GraphQL'].map((tech) => (
                    <Chip key={tech} label={tech} size="small" variant="outlined" />
                  ))}
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Experience Timeline */}
        <Grid item xs={12}>
          <Card
            component={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <CardContent>
              <Typography variant="h5" sx={{ mb: 3, textAlign: 'center' }}>
                Experience & Education
              </Typography>

              <Timeline position="alternate">
                {experience.map((item, index) => (
                  <TimelineItem key={index}>
                    <TimelineSeparator>
                      <TimelineDot color="primary">
                        {item.icon}
                      </TimelineDot>
                      {index < experience.length - 1 && <TimelineConnector />}
                    </TimelineSeparator>
                    <TimelineContent sx={{ py: '12px', px: 2 }}>
                      <Typography variant="h6" component="span">
                        {item.title}
                      </Typography>
                      <Typography variant="subtitle1" color="text.secondary">
                        {item.company}
                      </Typography>
                      <Typography variant="caption" display="block" color="text.secondary">
                        {item.period}
                      </Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        {item.description}
                      </Typography>
                    </TimelineContent>
                  </TimelineItem>
                ))}
              </Timeline>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  )
}

export default AboutPage
