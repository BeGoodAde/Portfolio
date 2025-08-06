import express from 'express';
const router = express.Router();

// Get all projects
router.get('/', (req, res) => {
  const projects = [
    {
      id: 1,
      title: 'CV Portfolio Website',
      description: 'Full-stack portfolio application with live chat and iOS notifications',
      technologies: ['React.js', 'Node.js', 'WebSocket', 'SQLite', 'Material-UI'],
      github: 'https://github.com/BeGoodAde/cv-portfolio',
      status: 'active',
      impact: 'Professional portfolio showcasing technical skills with modern design'
    },
    {
      id: 2,
      title: 'IoT Home Automation',
      description: 'Smart home system using Raspberry Pi and Arduino',
      technologies: ['Python', 'Raspberry Pi', 'Arduino', 'React.js', 'SQLite'],
      github: 'https://github.com/BeGoodAde/iot-home-automation',
      status: 'active',
      impact: 'Automated home environment with 40% energy savings'
    }
  ];
  
  res.json(projects);
});

// Get project by ID
router.get('/:id', (req, res) => {
  const projectId = parseInt(req.params.id);
  // This would typically query a database
  res.json({ 
    id: projectId,
    title: 'Sample Project',
    description: 'Project details...',
    technologies: ['React.js', 'Node.js'],
    status: 'active'
  });
});

export default router;
