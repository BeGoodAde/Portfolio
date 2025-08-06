import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--card-bg)',
      borderTop: '2px solid var(--border-color)',
      padding: '2rem',
      marginTop: '4rem',
      textAlign: 'center'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          
          {/* Brand Section */}
          <div>
            <h3 style={{ color: 'var(--text-accent)', marginBottom: '1rem' }}>
              💼 Portfolio
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Full-Stack Developer specializing in modern web technologies and IoT solutions.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 style={{ color: 'var(--text-accent)', marginBottom: '1rem' }}>
              📱 Connect with Me
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <a 
                href="https://github.com/BeGoodAde" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: 'var(--text-accent)', textDecoration: 'none', fontWeight: '600' }}
              >
                💻 GitHub - BeGoodAde
              </a>
              <a 
                href="https://www.linkedin.com/in/adelaja-isreal-bolarinwa/" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
              >
                💼 LinkedIn Profile
              </a>
              <a 
                href="mailto:bolarinwalaja@gmail.com"
                style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
              >
                📧 Email Me
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ color: 'var(--text-accent)', marginBottom: '1rem' }}>
              🔗 Quick Links
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <a href="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Home</a>
              <a href="/about" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>About</a>
              <a href="/projects" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Projects</a>
              <a href="/cv" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>CV</a>
              <a href="/contact" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Contact</a>
              <a href="/github" style={{ color: 'var(--text-accent)', textDecoration: 'none', fontWeight: '600' }}>💻 GitHub Info</a>
            </div>
          </div>

          {/* Technologies */}
          <div>
            <h3 style={{ color: 'var(--text-accent)', marginBottom: '1rem' }}>
              🛠 Technologies
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
              {['React.js', 'Node.js', 'PostgreSQL', 'TailwindCSS', 'Raspberry Pi', 'Arduino'].map((tech, index) => (
                <span 
                  key={index}
                  style={{
                    background: 'var(--hover-bg)',
                    color: 'var(--text-secondary)',
                    padding: '0.3rem 0.6rem',
                    borderRadius: '8px',
                    fontSize: '0.8rem'
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div style={{ 
          borderTop: '1px solid var(--border-color)', 
          paddingTop: '1rem',
          color: 'var(--text-secondary)',
          fontSize: '0.9rem'
        }}>
          <p>© 2025 Portfolio. Built with React.js, Node.js & passion for technology.</p>
          <p style={{ marginTop: '0.5rem' }}>
            🚀 Ready for new opportunities and exciting projects!
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;