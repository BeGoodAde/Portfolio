import { useParams, Link } from 'react-router-dom';

function ProjectDetailsPage() {
  const { id } = useParams();
  
  const projects = {
    1: {
      title: 'E-Commerce Platform',
      description: 'A comprehensive full-stack e-commerce solution built with modern web technologies',
      tech: ['React.js', 'Node.js', 'PostgreSQL', 'Express.js', 'Material-UI', 'JWT'],
      image: '🛒',
      status: 'Completed',
      github: 'https://github.com/BeGoodAde/ecommerce-platform',
      demo: 'https://demo-ecommerce.example.com',
      features: [
        'User authentication and authorization',
        'Product catalog with search and filtering',
        'Shopping cart and checkout process',
        'Payment integration (Stripe)',
        'Order management system',
        'Admin dashboard for inventory management',
        'Responsive design for all devices'
      ],
      challenges: [
        'Implementing secure payment processing',
        'Optimizing database queries for large product catalogs',
        'Building responsive UI components',
        'Managing complex state across the application'
      ],
      learnings: [
        'Advanced React state management with Context API',
        'RESTful API design and implementation',
        'Database schema design for e-commerce',
        'Security best practices for web applications'
      ]
    },
    2: {
      title: 'IoT Home Automation',
      description: 'Smart home system using Raspberry Pi and Arduino for comprehensive home automation',
      tech: ['Raspberry Pi', 'Arduino', 'Python', 'Node.js', 'MQTT', 'React.js'],
      image: '🏠',
      status: 'In Progress',
      github: 'https://github.com/BeGoodAde/iot-home-automation',
      features: [
        'Automated lighting control based on occupancy',
        'Temperature and humidity monitoring',
        'Smart door locks with mobile app control',
        'Energy consumption tracking',
        'Security camera integration',
        'Voice control integration',
        'Mobile app for remote control'
      ],
      challenges: [
        'Ensuring reliable wireless communication',
        'Managing multiple sensor inputs',
        'Creating intuitive user interfaces',
        'Implementing security for IoT devices'
      ],
      learnings: [
        'IoT architecture and protocols',
        'Embedded programming with Python',
        'Real-time data processing and visualization',
        'Mobile app development for IoT control'
      ]
    }
  };

  const project = projects[id] || projects[1];

  return (
    <div>
      <div className="portfolio-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <Link 
            to="/projects" 
            style={{ 
              color: 'var(--text-accent)', 
              textDecoration: 'none', 
              fontSize: '1.2rem' 
            }}
          >
            ← Back to Projects
          </Link>
        </div>
        <h1 className="portfolio-title">{project.image} {project.title}</h1>
        <p className="portfolio-subtitle">{project.description}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        {/* Project Overview */}
        <div className="card">
          <h2>📋 Project Overview</h2>
          <div style={{ textAlign: 'left' }}>
            <div style={{ marginBottom: '1rem' }}>
              <strong style={{ color: 'var(--text-accent)' }}>Status: </strong>
              <span style={{ 
                color: project.status === 'Completed' ? '#22c55e' : '#fbbf24',
                fontWeight: '600'
              }}>
                {project.status}
              </span>
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <strong style={{ color: 'var(--text-accent)' }}>Technologies:</strong>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                {project.tech.map((tech, index) => (
                  <span 
                    key={index}
                    style={{
                      fontSize: '0.85rem',
                      padding: '0.25rem 0.75rem',
                      backgroundColor: 'var(--accent-blue)',
                      color: 'var(--text-primary)',
                      borderRadius: '12px',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: 'var(--text-accent)',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: '600'
                }}
              >
                💻 View Code
              </a>
              
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: 'var(--accent-blue)',
                    color: 'white',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    fontWeight: '600'
                  }}
                >
                  🌐 Live Demo
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="card">
          <h2>✨ Key Features</h2>
          <ul style={{ textAlign: 'left', paddingLeft: '1.5rem' }}>
            {project.features.map((feature, index) => (
              <li key={index} style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Technical Challenges */}
      <div className="card">
        <h2>🎯 Technical Challenges</h2>
        <div style={{ textAlign: 'left', maxWidth: '800px', margin: '0 auto' }}>
          <ul style={{ paddingLeft: '1.5rem' }}>
            {project.challenges.map((challenge, index) => (
              <li key={index} style={{ marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
                {challenge}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Learning Outcomes */}
      <div className="card">
        <h2>📚 Key Learnings</h2>
        <div style={{ textAlign: 'left', maxWidth: '800px', margin: '0 auto' }}>
          <ul style={{ paddingLeft: '1.5rem' }}>
            {project.learnings.map((learning, index) => (
              <li key={index} style={{ marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
                {learning}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Project Gallery Placeholder */}
      <div className="card">
        <h2>📸 Project Gallery</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1rem',
          marginTop: '1rem'
        }}>
          {[1, 2, 3].map((num) => (
            <div 
              key={num}
              style={{
                background: 'var(--accent-blue)',
                height: '150px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px dashed var(--border-color)'
              }}
            >
              <span style={{ fontSize: '2rem' }}>📷</span>
            </div>
          ))}
        </div>
        <p style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
          Project screenshots and demos will be uploaded here
        </p>
      </div>
    </div>
  );
}

export default ProjectDetailsPage;