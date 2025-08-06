import { useState, useEffect } from 'react';

function HomePage() {
  const [profileImage, setProfileImage] = useState(null);

  // Load profile image from localStorage
  useEffect(() => {
    const savedProfile = localStorage.getItem('profileImage');
    if (savedProfile) {
      try {
        const parsedProfile = JSON.parse(savedProfile);
        setProfileImage(parsedProfile);
      } catch (error) {
        console.error('Error loading saved profile:', error);
      }
    }
  }, []);

  const technologies = [
    {
      name: 'React.js',
      icon: '⚛️',
      description: 'Modern frontend framework for building interactive user interfaces',
      level: 'Expert'
    },
    {
      name: 'Node.js',
      icon: '🟢',
      description: 'JavaScript runtime for building scalable backend applications',
      level: 'Advanced'
    },
    {
      name: 'PostgreSQL',
      icon: '🐘',
      description: 'Advanced relational database for complex data operations',
      level: 'Advanced'
    },
    {
      name: 'JavaScript',
      icon: '💛',
      description: 'Core programming language for web development',
      level: 'Expert'
    },
    {
      name: 'TypeScript',
      icon: '🔷',
      description: 'Typed JavaScript for better code quality and developer experience',
      level: 'Advanced'
    },
    {
      name: 'Express.js',
      icon: '🚀',
      description: 'Fast, minimalist web framework for Node.js applications',
      level: 'Advanced'
    },
    {
      name: 'Material-UI',
      icon: '🎨',
      description: 'React components implementing Google\'s Material Design',
      level: 'Advanced'
    },
    {
      name: 'TailwindCSS',
      icon: '🌊',
      description: 'Utility-first CSS framework for rapid UI development',
      level: 'Advanced'
    },
    {
      name: 'Git',
      icon: '📝',
      description: 'Version control system for tracking code changes',
      level: 'Expert'
    },
    {
      name: 'AWS',
      icon: '☁️',
      description: 'Cloud computing platform for scalable applications',
      level: 'Intermediate'
    },
    {
      name: 'Docker',
      icon: '🐳',
      description: 'Containerization platform for consistent deployments',
      level: 'Advanced'
    },
    {
      name: 'Raspberry Pi',
      icon: '🍓',
      description: 'IoT development with Linux-based single-board computers',
      level: 'Advanced'
    },
    {
      name: 'Arduino',
      icon: '🔧',
      description: 'Microcontroller programming for hardware automation projects',
      level: 'Advanced'
    }
  ];

  const skills = [
    'Full-Stack Development', 'IoT Systems', 'Cloud Architecture', 'API Design',
    'Database Design', 'DevOps', 'Mobile Development', 'UI/UX Design',
    'Agile Methodology', 'Technical Leadership', 'Problem Solving', 'Code Review'
  ];

  return (
    <div>
      {/* Modern Hero Section */}
      <div className="modern-hero">
        <h1 style={{ 
          fontSize: '3.5rem', 
          margin: '0 0 1rem 0', 
          background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: '700',
          letterSpacing: '-2px'
        }}>
          Full-Stack Developer & IoT Specialist
        </h1>
        <p style={{ 
          fontSize: '1.3rem', 
          opacity: '0.95', 
          maxWidth: '600px', 
          margin: '0 auto 2rem auto',
          lineHeight: '1.6'
        }}>
          Crafting innovative digital solutions with cutting-edge technology and creative problem-solving
        </p>
        
        {/* Open to Work Badge */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center', 
          marginBottom: '2rem'
        }}>
          {profileImage ? (
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <img 
                src={profileImage.url} 
                alt="Adelaja Isreal Bolarinwa - Open to Work" 
                style={{ 
                  width: '180px', 
                  height: '180px', 
                  borderRadius: '50%',
                  objectFit: 'cover',
                  boxShadow: '0 15px 35px rgba(0, 0, 0, 0.2)',
                  border: '4px solid rgba(255, 255, 255, 0.3)',
                  transition: 'transform 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.1) rotate(5deg)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1) rotate(0deg)'}
              />
              <div style={{
                position: 'absolute',
                bottom: '10px',
                right: '10px',
                background: 'linear-gradient(135deg, #10b981, #059669)',
                color: 'white',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                border: '3px solid white',
                boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)',
                animation: 'pulse 2s infinite'
              }}>
                💼
              </div>
            </div>
          ) : (
            <img 
              src="/opentowork.png" 
              alt="Open to Work - Actively seeking new opportunities" 
              style={{ 
                width: '180px', 
                height: '180px', 
                borderRadius: '50%',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.2)',
                border: '4px solid rgba(255, 255, 255, 0.3)',
                transition: 'transform 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.1) rotate(5deg)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1) rotate(0deg)'}
            />
          )}
          
          {profileImage && (
            <div style={{
              marginTop: '1rem',
              padding: '0.5rem 1rem',
              background: 'linear-gradient(135deg, #10b981, #059669)',
              color: 'white',
              borderRadius: '25px',
              fontSize: '0.9rem',
              fontWeight: '600',
              textAlign: 'center',
              boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)',
              animation: 'fadeInUp 1s ease-out'
            }}>
              🟢 Open to Work - Ready for New Opportunities
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
          gap: '1.5rem',
          marginTop: '2rem',
          maxWidth: '600px',
          margin: '2rem auto 0 auto'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#fbbf24' }}>5+</div>
            <div style={{ fontSize: '0.9rem', opacity: '0.8' }}>Years Experience</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#10b981' }}>50+</div>
            <div style={{ fontSize: '0.9rem', opacity: '0.8' }}>Projects Completed</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#3b82f6' }}>15+</div>
            <div style={{ fontSize: '0.9rem', opacity: '0.8' }}>Technologies</div>
          </div>
        </div>
      </div>

      {/* Professional Overview Section */}
      <div className="recruiter-section">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>
          🎯 Professional Overview
        </h2>
        <div className="portfolio-grid">
          <div className="feature-card">
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💼</div>
            <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>Experience Level</h3>
            <p style={{ margin: '0', fontSize: '1.1rem', color: '#4b5563' }}>
              5+ years in full-stack development with proven track record in scalable applications
            </p>
          </div>
          <div className="feature-card">
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
            <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>Specialization</h3>
            <p style={{ margin: '0', fontSize: '1.1rem', color: '#4b5563' }}>
              React.js, Node.js, IoT systems, and cloud deployment with AWS
            </p>
          </div>
          <div className="feature-card">
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
            <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>Value Proposition</h3>
            <p style={{ margin: '0', fontSize: '1.1rem', color: '#4b5563' }}>
              Bridge between technical innovation and business requirements
            </p>
          </div>
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <p style={{ fontSize: '1.2rem', margin: '0 0 1.5rem 0' }}>
            <strong>Ready to contribute to your team?</strong> Let's discuss how I can help drive your technical initiatives forward.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="https://github.com/BeGoodAde"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'white',
                color: '#4facfe',
                padding: '1rem 2rem',
                borderRadius: '50px',
                textDecoration: 'none',
                fontWeight: '700',
                fontSize: '1.1rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
                transition: 'all 0.3s ease'
              }}
            >
              💻 Review My Code
            </a>
            <a
              href="/contact"
              style={{
                background: 'transparent',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: '50px',
                textDecoration: 'none',
                fontWeight: '700',
                fontSize: '1.1rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                border: '2px solid white',
                transition: 'all 0.3s ease'
              }}
            >
              📧 Contact Me
            </a>
          </div>
        </div>
      </div>

      {/* Skills Overview */}
      <div className="card" style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.2rem', marginBottom: '1.5rem', color: '#667eea' }}>
          🛠️ Core Skills & Expertise
        </h2>
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: '0.75rem', 
          justifyContent: 'center',
          marginBottom: '1.5rem'
        }}>
          {skills.map((skill, index) => (
            <span key={index} className="skill-badge">
              {skill}
            </span>
          ))}
        </div>
        <p style={{ fontSize: '1.1rem', color: '#6b7280', maxWidth: '700px', margin: '0 auto' }}>
          Continuously learning and adapting to new technologies to deliver cutting-edge solutions 
          that drive business growth and innovation.
        </p>
      </div>

      <section>
        <h2 className="core-tech-heading">
          Core Technologies & Expertise
        </h2>
        <div className="portfolio-grid">
          {technologies.map((tech, index) => (
            <div key={index} className="feature-card">
              <span style={{ fontSize: '4rem', display: 'block', marginBottom: '1rem' }}>{tech.icon}</span>
              <h3 style={{ 
                fontSize: '1.3rem', 
                margin: '0 0 0.5rem 0', 
                color: '#667eea',
                fontWeight: '600'
              }}>
                {tech.name}
              </h3>
              <div style={{ 
                display: 'inline-block',
                padding: '0.25rem 0.75rem',
                background: tech.level === 'Expert' ? '#10b981' : tech.level === 'Advanced' ? '#3b82f6' : '#f59e0b',
                color: 'white',
                borderRadius: '12px',
                fontSize: '0.75rem',
                fontWeight: '600',
                marginBottom: '1rem'
              }}>
                {tech.level}
              </div>
              <p style={{ 
                fontSize: '0.95rem', 
                color: '#6b7280', 
                margin: '0',
                lineHeight: '1.5'
              }}>
                {tech.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* GitHub Call-to-Action for Recruiters */}
      <div className="github-highlight">
        <h2 style={{ fontSize: '2.2rem', marginBottom: '1.5rem', textAlign: 'center' }}>
          🚀 For Recruiters & Technical Leaders
        </h2>
        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', textAlign: 'center' }}>
          Want to assess my technical abilities? My GitHub profile showcases production-ready code, 
          clean architecture, and innovative problem-solving approaches.
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ color: '#fbbf24', marginBottom: '1rem' }}>📈 Commit Quality</h3>
            <p>Consistent commits with clear messages and incremental improvements</p>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ color: '#10b981', marginBottom: '1rem' }}>📚 Documentation</h3>
            <p>Comprehensive README files and inline code documentation</p>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ color: '#3b82f6', marginBottom: '1rem' }}>🧪 Best Practices</h3>
            <p>Unit tests, error handling, and scalable architecture patterns</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="https://github.com/BeGoodAde"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: 'white',
              color: '#667eea',
              padding: '1rem 2rem',
              borderRadius: '50px',
              textDecoration: 'none',
              fontWeight: '700',
              fontSize: '1.1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
            }}
          >
            💻 Explore My GitHub
          </a>
          
          <a
            href="https://github.com/BeGoodAde?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: 'transparent',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '50px',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '1rem',
              border: '2px solid white',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.3s ease'
            }}
          >
            📂 View All Projects
          </a>
        </div>
        
        <div style={{ 
          marginTop: '2rem', 
          padding: '1.5rem', 
          background: 'rgba(255, 255, 255, 0.1)', 
          borderRadius: '12px',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: '1rem', margin: '0' }}>
            💡 <strong>Pro Tip:</strong> Click through my repositories to see commit history, 
            code quality, and project evolution. Feel free to open issues or start discussions!
          </p>
        </div>
      </div>

      <div className="card">
        <h2>Specializations</h2>
        <div style={{ textAlign: 'left', maxWidth: '800px', margin: '0 auto' }}>
          <h3>🌐 Full-Stack Web Development</h3>
          <p>Building scalable web applications with React.js, Node.js, and modern databases</p>
          
          <h3>🤖 IoT & Hardware Programming</h3>
          <p>Creating innovative solutions with Raspberry Pi and Arduino for automation and sensor integration</p>
          
          <h3>☁️ Cloud & DevOps</h3>
          <p>Deploying applications on AWS with Docker containerization and CI/CD pipelines</p>
          
          <h3>🎨 Modern UI/UX</h3>
          <p>Crafting beautiful, responsive interfaces with Material-UI and TailwindCSS</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;