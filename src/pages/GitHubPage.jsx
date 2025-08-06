function GitHubPage() {
  return (
    <div>
      <div className="portfolio-header">
        <h1 className="portfolio-title">💻 My GitHub Profile</h1>
        <p className="portfolio-subtitle">Explore my code, repositories, and development activity</p>
      </div>

      {/* Quick Access Section */}
      <div className="card" style={{ 
        background: 'linear-gradient(135deg, var(--primary-blue) 0%, var(--accent-blue) 100%)',
        border: '2px solid var(--text-accent)'
      }}>
        <h2>🚀 Quick Access to My GitHub</h2>
        <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
          View my repositories, code quality, commit history, and project implementations
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <a
            href="https://github.com/BeGoodAde"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: 'var(--text-accent)',
              color: 'white',
              padding: '1.5rem',
              borderRadius: '12px',
              textDecoration: 'none',
              fontWeight: '700',
              fontSize: '1.1rem',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
            }}
          >
            👤 View Main Profile
            <div style={{ fontSize: '0.9rem', fontWeight: '400', marginTop: '0.5rem' }}>
              github.com/BeGoodAde
            </div>
          </a>
          
          <a
            href="https://github.com/BeGoodAde?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: 'transparent',
              color: 'var(--text-accent)',
              padding: '1.5rem',
              borderRadius: '12px',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '1.1rem',
              border: '2px solid var(--text-accent)',
              textAlign: 'center',
              transition: 'all 0.3s ease'
            }}
          >
            📂 Browse All Repositories
            <div style={{ fontSize: '0.9rem', fontWeight: '400', marginTop: '0.5rem' }}>
              See all my projects
            </div>
          </a>
        </div>
      </div>

      {/* Featured Repositories */}
      <div className="card">
        <h2>⭐ Featured Repositories</h2>
        <div className="tech-grid">
          <div className="tech-card">
            <span className="tech-icon">🛒</span>
            <h3 className="tech-name">E-Commerce Platform</h3>
            <p className="tech-description">
              Full-stack e-commerce application with React, Node.js, and PostgreSQL
            </p>
            <a
              href="https://github.com/BeGoodAde/ecommerce-platform"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'var(--text-accent)',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '600',
                display: 'inline-block',
                marginTop: '1rem'
              }}
            >
              💻 View Code
            </a>
          </div>

          <div className="tech-card">
            <span className="tech-icon">🏠</span>
            <h3 className="tech-name">IoT Home Automation</h3>
            <p className="tech-description">
              Smart home system using Raspberry Pi and Arduino for automation
            </p>
            <a
              href="https://github.com/BeGoodAde/iot-home-automation"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'var(--text-accent)',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '600',
                display: 'inline-block',
                marginTop: '1rem'
              }}
            >
              💻 View Code
            </a>
          </div>

          <div className="tech-card">
            <span className="tech-icon">📋</span>
            <h3 className="tech-name">Task Management App</h3>
            <p className="tech-description">
              Collaborative task management with real-time updates using Socket.io
            </p>
            <a
              href="https://github.com/BeGoodAde/task-management"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'var(--text-accent)',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '600',
                display: 'inline-block',
                marginTop: '1rem'
              }}
            >
              💻 View Code
            </a>
          </div>

          <div className="tech-card">
            <span className="tech-icon">🌱</span>
            <h3 className="tech-name">Smart Garden System</h3>
            <p className="tech-description">
              Automated plant watering with sensors and mobile app control
            </p>
            <a
              href="https://github.com/BeGoodAde/smart-garden"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'var(--text-accent)',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '600',
                display: 'inline-block',
                marginTop: '1rem'
              }}
            >
              💻 View Code
            </a>
          </div>
        </div>
      </div>

      {/* GitHub Stats Info */}
      <div className="card">
        <h2>📊 GitHub Activity</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1.5rem',
          textAlign: 'center'
        }}>
          <div style={{ 
            background: 'var(--accent-blue)', 
            padding: '1.5rem', 
            borderRadius: '12px' 
          }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-accent)' }}>📈 Contributions</h3>
            <p style={{ margin: '0', fontSize: '0.9rem' }}>Active development with regular commits</p>
          </div>
          
          <div style={{ 
            background: 'var(--accent-blue)', 
            padding: '1.5rem', 
            borderRadius: '12px' 
          }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-accent)' }}>🔧 Technologies</h3>
            <p style={{ margin: '0', fontSize: '0.9rem' }}>React, Node.js, Python, IoT</p>
          </div>
          
          <div style={{ 
            background: 'var(--accent-blue)', 
            padding: '1.5rem', 
            borderRadius: '12px' 
          }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-accent)' }}>💼 Projects</h3>
            <p style={{ margin: '0', fontSize: '0.9rem' }}>Web apps, IoT solutions, APIs</p>
          </div>
          
          <div style={{ 
            background: 'var(--accent-blue)', 
            padding: '1.5rem', 
            borderRadius: '12px' 
          }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-accent)' }}>📝 Documentation</h3>
            <p style={{ margin: '0', fontSize: '0.9rem' }}>Well-documented code and READMEs</p>
          </div>
        </div>
      </div>

      {/* Call to Action for Recruiters */}
      <div className="card">
        <h2>🎯 For Recruiters & Employers</h2>
        <div style={{ textAlign: 'left', maxWidth: '800px', margin: '0 auto' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
            My GitHub profile provides comprehensive insight into my development skills and practices:
          </p>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>📋 What You Can Evaluate:</h3>
            <ul style={{ paddingLeft: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}>Code quality and structure</li>
              <li style={{ marginBottom: '0.5rem' }}>Commit history and development workflow</li>
              <li style={{ marginBottom: '0.5rem' }}>Project documentation and README files</li>
              <li style={{ marginBottom: '0.5rem' }}>Technology usage and best practices</li>
              <li style={{ marginBottom: '0.5rem' }}>Problem-solving approaches</li>
            </ul>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h3>💬 How to Engage:</h3>
            <ul style={{ paddingLeft: '1.5rem' }}>
              <li style={{ marginBottom: '0.5rem' }}>⭐ Star repositories you find interesting</li>
              <li style={{ marginBottom: '0.5rem' }}>💬 Comment on code or ask questions</li>
              <li style={{ marginBottom: '0.5rem' }}>🔄 Follow my profile for updates</li>
              <li style={{ marginBottom: '0.5rem' }}>📧 Reach out via issues or direct contact</li>
            </ul>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <a
              href="https://github.com/BeGoodAde"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'var(--text-accent)',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: '12px',
                textDecoration: 'none',
                fontWeight: '700',
                fontSize: '1.1rem',
                display: 'inline-block',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
              }}
            >
              🚀 Visit My GitHub Profile Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GitHubPage;
