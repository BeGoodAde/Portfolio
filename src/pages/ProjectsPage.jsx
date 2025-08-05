import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Sample projects data - in real app this would come from your backend/GitHub API
    const sampleProjects = [
      {
        id: 1,
        name: 'CV Portfolio Application',
        description: 'Full-stack web application built with React.js and Node.js for showcasing professional portfolio',
        technologies: ['React.js', 'Node.js', 'PostgreSQL', 'Material-UI'],
        github: 'https://github.com/yourusername/cv-portfolio',
        demo: 'http://localhost:5175',
        status: 'Active',
        category: 'Web Application'
      },
      {
        id: 2,
        name: 'IoT Home Automation',
        description: 'Smart home system using Raspberry Pi for controlling lights, temperature, and security sensors',
        technologies: ['Raspberry Pi', 'Python', 'IoT Sensors', 'MQTT'],
        github: 'https://github.com/yourusername/iot-home',
        demo: null,
        status: 'In Progress',
        category: 'IoT Project'
      },
      {
        id: 3,
        name: 'Arduino Weather Station',
        description: 'Weather monitoring system with Arduino, collecting and displaying environmental data',
        technologies: ['Arduino', 'C++', 'Sensors', 'LCD Display'],
        github: 'https://github.com/yourusername/weather-station',
        demo: null,
        status: 'Completed',
        category: 'Hardware Project'
      },
      {
        id: 4,
        name: 'E-commerce API',
        description: 'RESTful API backend for e-commerce platform with authentication and payment integration',
        technologies: ['Node.js', 'Express.js', 'PostgreSQL', 'JWT'],
        github: 'https://github.com/yourusername/ecommerce-api',
        demo: 'https://api.example.com',
        status: 'Completed',
        category: 'Backend API'
      }
    ];

    // Simulate API call
    setTimeout(() => {
      setProjects(sampleProjects);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'var(--text-accent)';
      case 'Completed': return '#10b981';
      case 'In Progress': return '#f59e0b';
      default: return 'var(--text-secondary)';
    }
  };

  if (loading) {
    return (
      <div>
        <div className="portfolio-header">
          <h1 className="portfolio-title">My Projects</h1>
          <p className="portfolio-subtitle">Loading awesome projects...</p>
        </div>
        <div className="card">
          <p>🔄 Loading projects from GitHub and database...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="portfolio-header">
        <h1 className="portfolio-title">My Projects</h1>
        <p className="portfolio-subtitle">Web Applications, IoT Solutions & Hardware Projects</p>
      </div>

      <div className="card">
        <h2>🚀 Featured Projects</h2>
        <p>Here are some of my recent projects showcasing full-stack development and IoT expertise:</p>
      </div>

      <div className="tech-grid">
        {projects.map((project) => (
          <div key={project.id} className="tech-card" style={{ textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <h3 className="tech-name" style={{ margin: 0, fontSize: '1.3rem' }}>{project.name}</h3>
              <span 
                style={{ 
                  color: getStatusColor(project.status),
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  padding: '0.2rem 0.5rem',
                  borderRadius: '8px',
                  border: `1px solid ${getStatusColor(project.status)}`
                }}
              >
                {project.status}
              </span>
            </div>
            
            <p className="tech-description" style={{ marginBottom: '1rem' }}>
              {project.description}
            </p>
            
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ color: 'var(--text-accent)', fontWeight: '600', marginBottom: '0.5rem' }}>
                {project.category}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {project.technologies.map((tech, index) => (
                  <span 
                    key={index}
                    style={{
                      background: 'var(--hover-bg)',
                      color: 'var(--text-secondary)',
                      padding: '0.3rem 0.8rem',
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  padding: '0.5rem 1rem',
                  background: 'var(--card-bg)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease'
                }}
              >
                📱 GitHub
              </a>
              {project.demo && (
                <a 
                  href={project.demo} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{
                    padding: '0.5rem 1rem',
                    background: 'var(--text-accent)',
                    border: '1px solid var(--text-accent)',
                    borderRadius: '8px',
                    color: 'var(--primary-dark)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                >
                  🌐 Live Demo
                </a>
              )}
              <Link 
                to={`/projects/${project.id}`}
                style={{
                  padding: '0.5rem 1rem',
                  background: 'transparent',
                  border: '1px solid var(--text-accent)',
                  borderRadius: '8px',
                  color: 'var(--text-accent)',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease'
                }}
              >
                📖 Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h2>🔧 Development Approach</h2>
        <div style={{ textAlign: 'left', maxWidth: '800px', margin: '0 auto' }}>
          <p>
            Each project follows modern development practices including version control with Git, 
            responsive design principles, and thorough testing. I focus on creating scalable, 
            maintainable code that solves real-world problems.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;