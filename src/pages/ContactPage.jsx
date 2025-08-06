import { useState } from 'react';
import ImageUpload from '../components/ImageUpload';

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setSubmitStatus('success');
      setIsSubmitting(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <div>
      <div className="portfolio-header">
        <h1 className="portfolio-title">Contact Me</h1>
        <p className="portfolio-subtitle">Construction Engineer | Technical Service Professional | Cloud Database Engineer: Full-Stack Developer & IoT Enthusiast</p>
        <p className="portfolio-subtitle">Let's discuss your project or opportunity</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        {/* Contact Form */}
        <div className="card">
          <h2>📧 Send Message</h2>
          {submitStatus === 'success' && (
            <div style={{ 
              background: 'rgba(34, 197, 94, 0.1)', 
              border: '1px solid #22c55e', 
              padding: '1rem', 
              borderRadius: '8px', 
              marginBottom: '1rem',
              color: '#22c55e'
            }}>
              ✅ Message sent successfully! I'll get back to you soon.
            </div>
          )}
          
          <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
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
                  border: '2px solid var(--border-color)',
                  borderRadius: '8px',
                  background: 'var(--card-bg)',
                  color: 'var(--text-primary)',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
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
                  border: '2px solid var(--border-color)',
                  borderRadius: '8px',
                  background: 'var(--card-bg)',
                  color: 'var(--text-primary)',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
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
                  border: '2px solid var(--border-color)',
                  borderRadius: '8px',
                  background: 'var(--card-bg)',
                  color: 'var(--text-primary)',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                Message *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid var(--border-color)',
                  borderRadius: '8px',
                  background: 'var(--card-bg)',
                  color: 'var(--text-primary)',
                  fontSize: '1rem',
                  resize: 'vertical'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                background: isSubmitting ? 'var(--accent-blue)' : 'var(--text-accent)',
                color: 'white',
                padding: '0.75rem 2rem',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {isSubmitting ? '⏳ Sending...' : '📤 Send Message'}
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="card">
          <h2>📍 Contact Information</h2>
          <div style={{ textAlign: 'left' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ color: 'var(--text-accent)', marginBottom: '0.5rem' }}>📧 Email</h3>
              <a 
                href="mailto:bolarinwalaja@gmail.com"
                style={{ color: 'var(--text-accent)', textDecoration: 'none' }}
              >
                bolarinwalaja@gmail.com
              </a>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ color: 'var(--text-accent)', marginBottom: '0.5rem' }}>💼 LinkedIn</h3>
              <a 
                href="https://www.linkedin.com/in/adelaja-isreal-bolarinwa/" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: 'var(--text-accent)', textDecoration: 'none' }}
              >
                linkedin.com/in/adelaja-isreal-bolarinwa
              </a>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ color: 'var(--text-accent)', marginBottom: '0.5rem' }}>GitHub - View & Comment on Projects</h3>
              <a 
                href="https://github.com/BeGoodAde" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ 
                  color: 'var(--text-accent)', 
                  textDecoration: 'none',
                  display: 'block',
                  marginBottom: '0.5rem'
                }}
              >
                github.com/BeGoodAde
              </a>
              <p style={{ 
                color: 'var(--text-secondary)', 
                fontSize: '0.9rem',
                fontStyle: 'italic',
                margin: '0'
              }}>
                Recruiters: Please visit my GitHub to review code quality, comment on projects, and see my development activity!
              </p>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ color: 'var(--text-accent)', marginBottom: '0.5rem' }}>📱 Phone</h3>
              <a 
                href="tel:+2348058587474"
                style={{ color: 'var(--text-accent)', textDecoration: 'none' }}
              >
                +234 805 858 7474
              </a>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ color: 'var(--text-accent)', marginBottom: '0.5rem' }}>🌍 Location</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Nigeria</p>
            </div>
          </div>
        </div>
      </div>

      {/* Image Upload Section */}
      <ImageUpload />

      <div className="card">
        <h2>🤝 Let's Work Together</h2>
        <p>
          I'm always interested in discussing new opportunities, innovative projects, 
          or collaborating on exciting ventures. Whether you're looking for full-stack 
          development, IoT solutions, or technical consulting, I'd love to hear from you!
        </p>
        
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <span style={{ 
            padding: '0.5rem 1rem', 
            background: 'var(--accent-blue)', 
            borderRadius: '20px', 
            fontSize: '0.9rem' 
          }}>
            �️ Construction Engineering
          </span>
          <span style={{ 
            padding: '0.5rem 1rem', 
            background: 'var(--accent-blue)', 
            borderRadius: '20px', 
            fontSize: '0.9rem' 
          }}>
            �🌐 Web Development
          </span>
          <span style={{ 
            padding: '0.5rem 1rem', 
            background: 'var(--accent-blue)', 
            borderRadius: '20px', 
            fontSize: '0.9rem' 
          }}>
            🤖 IoT Solutions
          </span>
          <span style={{ 
            padding: '0.5rem 1rem', 
            background: 'var(--accent-blue)', 
            borderRadius: '20px', 
            fontSize: '0.9rem' 
          }}>
            ☁️ Cloud Development
          </span>
          <span style={{ 
            padding: '0.5rem 1rem', 
            background: 'var(--accent-blue)', 
            borderRadius: '20px', 
            fontSize: '0.9rem' 
          }}>
            📱 Mobile Apps
          </span>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;