import React from 'react';
import { useParams, Link } from 'react-router-dom';

const ProjectDetailsPage = () => {
  const { id } = useParams();

  // Sample project details - in real app this would come from your backend
  const projectDetails = {
    1: {
      name: 'CV Portfolio Application',
      description: 'A comprehensive full-stack web application built with React.js and Node.js for showcasing professional portfolio with modern UI and robust backend.',
      longDescription: `This portfolio application demonstrates modern web development practices with a focus on user experience and professional presentation. The frontend utilizes React.js with Material-UI for a polished interface, while the backend provides RESTful APIs for dynamic content management.`,
      technologies: ['React.js', 'Node.js', 'PostgreSQL', 'Material-UI', 'Express.js', 'JWT'],
      features: [
        'Responsive design for all devices',
        'CV upload and management system',
        'Project showcase with GitHub integration',
        'Contact form with backend processing',
        'Professional dark blue theme',
        'Real-time data updates'
      ],
      github: 'https://github.com/yourusername/cv-portfolio',
      demo: 'http://localhost:5175',
      status: 'Active',
      category: 'Web Application',
      images: ['📱', '💻', '🖥️'],
      challenges: 'Implementing secure file upload, creating responsive design, integrating multiple APIs',
      solutions: 'Used Multer for file handling, CSS Grid/Flexbox for responsiveness, async/await for API calls'
    },
    2: {
      name: 'IoT Home Automation',
      description: 'Smart home system using Raspberry Pi for controlling lights, temperature, and security sensors with web-based dashboard.',
      longDescription: `An intelligent home automation system that bridges the gap between traditional home appliances and modern smart technology. Uses Raspberry Pi as the central hub with Python-based control scripts.`,
      technologies: ['Raspberry Pi', 'Python', 'IoT Sensors', 'MQTT', 'Flask', 'SQLite'],
      features: [
        'Remote control of lights and appliances',
        'Temperature and humidity monitoring',
        'Security system with motion detection',
        'Web-based control dashboard',
        'Mobile app integration',
        'Automated scheduling system'
      ],
      github: 'https://github.com/yourusername/iot-home',
      demo: null,
      status: 'In Progress',
      category: 'IoT Project',
      images: ['🏠', '🌡️', '💡'],
      challenges: 'Sensor calibration, network connectivity, real-time data processing',
      solutions: 'Implemented MQTT protocol, used threading for concurrent operations, created buffering system'
    }
  };

  const project = projectDetails[id];

  if (!project) {
    return (
      <div>
        <div className="portfolio-header">
          <h1 className="portfolio-title">Project Not Found</h1>
          <p className="portfolio-subtitle">The requested project could not be found</p>
        </div>
        <div className="card">
          <p>Sorry, the project you're looking for doesn't exist.</p>
          <Link to="/projects" className="cta-button">
            ← Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="portfolio-header">
        <h1 className="portfolio-title">{project.name}</h1>
        <p className="portfolio-subtitle">{project.category}</p>
        <div style={{ marginTop: '1rem' }}>
          <span 
            style={{ 
              color: project.status === 'Active' ? 'var(--text-accent)' : '#10b981',
              fontSize: '1.1rem',
              fontWeight: '600',
              padding: '0.5rem 1rem',
              borderRadius: '12px',
              border: `2px solid ${project.status === 'Active' ? 'var(--text-accent)' : '#10b981'}`
            }}
          >
            {project.status}
          </span>
        </div>
      </div>

      <div className="card">
        <h2>📖 Project Overview</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
          {project.longDescription}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        
        {/* Technologies Used */}
        <div className="card">
          <h2>🛠 Technologies Used</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {project.technologies.map((tech, index) => (
              <span 
                key={index}
                style={{
                  background: 'var(--hover-bg)',
                  color: 'var(--text-accent)',
                  padding: '0.5rem 1rem',
                  borderRadius: '12px',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  border: '1px solid var(--text-accent)'
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Project Images/Icons */}
        <div className="card">
          <h2>🖼️ Project Highlights</h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', fontSize: '4rem' }}>
            {project.images.map((icon, index) => (
              <span key={index} style={{ opacity: 0.8 }}>{icon}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="card">
        <h2>✨ Key Features</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          {project.features.map((feature, index) => (
            <div 
              key={index}
              style={{
                background: 'var(--hover-bg)',
                padding: '1rem',
                borderRadius: '12px',
                border: '1px solid var(--border-color)'
              }}
            >
              <span style={{ color: 'var(--text-accent)', marginRight: '0.5rem' }}>✓</span>
              {feature}
            </div>
          ))}
        </div>
      </div>

      {/* Challenges & Solutions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        
        <div className="card">
          <h2>🎯 Challenges</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            {project.challenges}
          </p>
        </div>

        <div className="card">
          <h2>💡 Solutions</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            {project.solutions}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="card">
        <h2>🚀 Explore This Project</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a 
            href={project.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="cta-button"
          >
            📱 View on GitHub
          </a>
          {project.demo && (
            <a 
              href={project.demo} 
              target="_blank" 
              rel="noopener noreferrer"
              className="cta-button"
            >
              🌐 Live Demo
            </a>
          )}
          <Link to="/projects" className="cta-button secondary">
            ← Back to Projects
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;