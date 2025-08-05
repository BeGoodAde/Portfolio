import React, { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Here you would typically send to your backend API
      // const response = await fetch('/api/contact', {...});
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="portfolio-header">
        <h1 className="portfolio-title">Get In Touch</h1>
        <p className="portfolio-subtitle">Let's discuss your next project or opportunity</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        
        {/* Contact Form */}
        <div className="card">
          <h2>📧 Send Me a Message</h2>
          <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
                Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: '2px solid var(--border-color)',
                  background: 'var(--card-bg)',
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: '2px solid var(--border-color)',
                  background: 'var(--card-bg)',
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
                Subject *
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: '2px solid var(--border-color)',
                  background: 'var(--card-bg)',
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontWeight: '600' }}>
                Message *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  border: '2px solid var(--border-color)',
                  background: 'var(--card-bg)',
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  resize: 'vertical',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                width: '100%',
                padding: '1rem',
                background: isSubmitting ? 'var(--hover-bg)' : 'var(--text-accent)',
                color: isSubmitting ? 'var(--text-secondary)' : 'var(--primary-dark)',
                border: 'none',
                borderRadius: '12px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {isSubmitting ? '📤 Sending...' : '🚀 Send Message'}
            </button>

            {submitStatus === 'success' && (
              <p style={{ color: '#10b981', marginTop: '1rem', textAlign: 'center' }}>
                ✅ Message sent successfully! I'll get back to you soon.
              </p>
            )}

            {submitStatus === 'error' && (
              <p style={{ color: '#ef4444', marginTop: '1rem', textAlign: 'center' }}>
                ❌ Failed to send message. Please try again.
              </p>
            )}
          </form>
        </div>

        {/* Contact Information */}
        <div className="card">
          <h2>📱 Contact Information</h2>
          <div style={{ textAlign: 'left' }}>
            
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: 'var(--text-accent)', marginBottom: '1rem' }}>🌐 Professional Links</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <a 
                  href="https://github.com/yourusername" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  📱 GitHub Profile
                </a>
                <a 
                  href="https://linkedin.com/in/yourusername" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  💼 LinkedIn Profile
                </a>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                  📧 your.email@example.com
                </p>
              </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: 'var(--text-accent)', marginBottom: '1rem' }}>⚡ Quick Response</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                I typically respond to messages within 24 hours. For urgent inquiries, 
                feel free to connect with me on LinkedIn.
              </p>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: 'var(--text-accent)', marginBottom: '1rem' }}>🚀 Let's Collaborate</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Whether you're looking for a developer for your next project, 
                interested in IoT solutions, or want to discuss technology, 
                I'd love to hear from you!
              </p>
            </div>

            <div>
              <h3 style={{ color: 'var(--text-accent)', marginBottom: '1rem' }}>🛠 Services Available</h3>
              <ul style={{ color: 'var(--text-secondary)' }}>
                <li>Full-stack web application development</li>
                <li>IoT solutions and hardware programming</li>
                <li>Database design and optimization</li>
                <li>Cloud deployment and DevOps</li>
                <li>Technical consulting and code review</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;