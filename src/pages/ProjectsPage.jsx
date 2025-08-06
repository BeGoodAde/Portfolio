import { Link } from 'react-router-dom';

function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce application with React, Node.js, and PostgreSQL',
      tech: ['React.js', 'Node.js', 'PostgreSQL', 'Express.js'],
      image: '🛒',
      status: 'Completed',
      github: 'https://github.com/BeGoodAde/ecommerce-platform',
      impact: 'Scalable solution supporting 10k+ concurrent users'
    },
    {
      id: 2,
      title: 'IoT Home Automation',
      description: 'Smart home system using Raspberry Pi and Arduino for automated lighting and temperature control',
      tech: ['Raspberry Pi', 'Arduino', 'Python', 'Node.js'],
      image: '🏠',
      status: 'In Progress',
      github: 'https://github.com/BeGoodAde/iot-home-automation',
      impact: '30% energy savings through automated controls'
    },
    {
      id: 3,
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates',
      tech: ['React.js', 'Socket.io', 'MongoDB', 'Express.js'],
      image: '📋',
      status: 'Completed',
      github: 'https://github.com/BeGoodAde/task-management',
      impact: 'Improved team productivity by 40%'
    },
    {
      id: 4,
      title: 'Weather Station',
      description: 'IoT weather monitoring system with sensors and data visualization',
      tech: ['Arduino', 'JavaScript', 'Chart.js', 'AWS IoT'],
      image: '🌤️',
      status: 'Completed',
      github: 'https://github.com/BeGoodAde/weather-station',
      impact: 'Real-time monitoring with 99.9% uptime'
    },
    {
      id: 5,
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media management with multiple platform integration',
      tech: ['TypeScript', 'React.js', 'Material-UI', 'Node.js'],
      image: '📊',
      status: 'In Progress',
      github: 'https://github.com/BeGoodAde/social-dashboard',
      impact: 'Unified analytics across 5+ platforms'
    },
    {
      id: 6,
      title: 'Smart Garden System',
      description: 'Automated plant watering system with moisture sensors and mobile app control',
      tech: ['Raspberry Pi', 'Python', 'React Native', 'MQTT'],
      image: '🌱',
      status: 'Completed',
      github: 'https://github.com/BeGoodAde/smart-garden',
      impact: 'Reduced water usage by 50% with automated irrigation'
    }
  ];

  const getStatusColor = (status) => {
    return status === 'Completed' ? '#10b981' : '#f59e0b';
  };

  return (
    <div className="projects-container">
      <div className="portfolio-header" style={{ color: 'white' }}>
        <h1 style={{ fontSize: '3rem', margin: '0', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
          Portfolio Projects
        </h1>
        <p style={{ fontSize: '1.3rem', opacity: '0.9' }}>
          Innovative solutions showcasing full-stack development and IoT expertise
        </p>
      </div>

      {/* Recruiter Call-to-Action Section */}
      <div className="recruiter-section">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>
          🎯 For Recruiters & Tech Leaders
        </h2>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
            <strong>Ready to evaluate my technical skills?</strong> Each project below demonstrates 
            production-ready code, best practices, and real-world problem solving.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '12px' }}>
              <strong>💻 Clean Code</strong>
              <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>Well-documented, maintainable code with proper architecture</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '12px' }}>
              <strong>🚀 Production Ready</strong>
              <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>Deployed applications with real user impact</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '12px' }}>
              <strong>🔧 Full Stack</strong>
              <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>Frontend, backend, database, and IoT integration</p>
            </div>
          </div>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <a
            href="https://github.com/BeGoodAde"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: 'white',
              color: '#4facfe',
              padding: '1rem 2.5rem',
              borderRadius: '50px',
              textDecoration: 'none',
              fontWeight: '700',
              fontSize: '1.2rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease'
            }}
          >
            📂 Review My GitHub Portfolio
          </a>
        </div>
      </div>

      <div style={{ padding: '0 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
          {projects.map((project) => (
            <div key={project.id} className="project-card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '3rem' }}>{project.image}</span>
                <span 
                  style={{ 
                    color: getStatusColor(project.status),
                    fontSize: '0.85rem',
                    fontWeight: '700',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    background: `${getStatusColor(project.status)}15`,
                    border: `2px solid ${getStatusColor(project.status)}`
                  }}
                >
                  {project.status}
                </span>
              </div>
              
              <h3 style={{ fontSize: '1.5rem', margin: '0 0 1rem 0', color: '#1f2937' }}>{project.title}</h3>
              <p style={{ color: '#6b7280', marginBottom: '1rem', lineHeight: '1.6' }}>
                {project.description}
              </p>
              
              <div style={{ marginBottom: '1.5rem', padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
                <p style={{ fontSize: '0.85rem', color: '#374151', marginBottom: '0.5rem', fontWeight: '600' }}>
                  💡 Business Impact:
                </p>
                <p style={{ fontSize: '0.9rem', color: '#059669', margin: '0', fontWeight: '500' }}>
                  {project.impact}
                </p>
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: '0.75rem', fontWeight: '600' }}>
                  🛠️ Tech Stack:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {project.tech.map((tech, index) => (
                    <span 
                      key={index}
                      style={{
                        fontSize: '0.75rem',
                        padding: '0.5rem 1rem',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        borderRadius: '15px',
                        fontWeight: '500'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link
                  to={`/projects/${project.id}`}
                  style={{
                    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                    color: 'white',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '25px',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 15px rgba(79, 172, 254, 0.3)'
                  }}
                >
                  📖 View Details
                </Link>
                
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: 'transparent',
                    color: '#667eea',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '25px',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    border: '2px solid #667eea',
                    transition: 'all 0.3s ease'
                  }}
                >
                  💻 Source Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Excellence Section */}
      <div style={{ padding: '0 2rem', marginTop: '3rem' }}>
        <div className="github-highlight" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.2rem', marginBottom: '1.5rem' }}>
            🔥 Why Hire Me?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <h3 style={{ color: '#fbbf24', marginBottom: '1rem' }}>⚡ Fast Delivery</h3>
              <p>Agile development with regular updates and clean, maintainable code</p>
            </div>
            <div>
              <h3 style={{ color: '#10b981', marginBottom: '1rem' }}>🎯 Problem Solver</h3>
              <p>Bridge technical and business requirements with innovative solutions</p>
            </div>
            <div>
              <h3 style={{ color: '#3b82f6', marginBottom: '1rem' }}>🚀 Full Stack</h3>
              <p>Frontend, backend, database, cloud deployment, and IoT integration</p>
            </div>
          </div>
          
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1.5rem', borderRadius: '12px', marginTop: '2rem' }}>
            <p style={{ fontSize: '1.1rem', margin: '0' }}>
              <strong>Ready to discuss your next project?</strong> Let's build something amazing together!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectsPage;