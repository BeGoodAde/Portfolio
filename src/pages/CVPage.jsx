import React, { useState } from 'react';

const CVPage = () => {
  const [uploadStatus, setUploadStatus] = useState('');

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadStatus(`Selected: ${file.name}`);
      // Here you would typically upload to your backend
    }
  };

  const downloadCV = () => {
    // This would typically download from your backend
    alert('CV download would start here - connect to your backend API');
  };

  return (
    <div>
      <div className="portfolio-header">
        <h1 className="portfolio-title">Curriculum Vitae</h1>
        <p className="portfolio-subtitle">Professional Experience & Qualifications</p>
      </div>

      <div className="card">
        <h2>📄 CV Management</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2rem' }}>
          <button onClick={downloadCV} className="cta-button">
            📥 Download Current CV
          </button>
          <label className="cta-button secondary" style={{ cursor: 'pointer' }}>
            📤 Upload New CV
            <input 
              type="file" 
              accept=".pdf,.doc,.docx" 
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
          </label>
        </div>
        {uploadStatus && (
          <p style={{ color: 'var(--text-accent)', marginTop: '1rem' }}>{uploadStatus}</p>
        )}
      </div>

      <div className="card">
        <h2>🎓 Professional Summary</h2>
        <div style={{ textAlign: 'left', maxWidth: '800px', margin: '0 auto' }}>
          <h3>Full-Stack Developer & IoT Specialist</h3>
          <p>
            Experienced developer with expertise in modern web technologies and hardware programming. 
            Proven track record of delivering scalable applications and innovative IoT solutions.
          </p>
        </div>
      </div>

      <div className="card">
        <h2>💼 Technical Skills</h2>
        <div style={{ textAlign: 'left', maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>Frontend Technologies</h3>
            <ul>
              <li>React.js - Component-based UI development</li>
              <li>TypeScript/JavaScript - Type-safe programming</li>
              <li>Material-UI & TailwindCSS - Modern styling frameworks</li>
              <li>Responsive Design - Mobile-first development</li>
            </ul>
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>Backend Technologies</h3>
            <ul>
              <li>Node.js & Express.js - Server-side development</li>
              <li>PostgreSQL - Database design and optimization</li>
              <li>RESTful APIs - Service architecture</li>
              <li>Authentication & Authorization - Security implementation</li>
            </ul>
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>DevOps & Cloud</h3>
            <ul>
              <li>AWS - Cloud infrastructure and deployment</li>
              <li>Docker - Containerization and orchestration</li>
              <li>Git - Version control and collaboration</li>
              <li>CI/CD - Automated deployment pipelines</li>
            </ul>
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>IoT & Hardware</h3>
            <ul>
              <li>Raspberry Pi - Linux-based IoT development</li>
              <li>Arduino - Microcontroller programming</li>
              <li>Sensor Integration - Hardware automation</li>
              <li>Embedded Systems - Real-time programming</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>🏆 Key Achievements</h2>
        <div style={{ textAlign: 'left', maxWidth: '800px', margin: '0 auto' }}>
          <ul>
            <li>Developed full-stack web applications with modern React.js and Node.js</li>
            <li>Implemented IoT solutions using Raspberry Pi and Arduino platforms</li>
            <li>Deployed scalable applications on AWS with Docker containerization</li>
            <li>Created responsive, accessible user interfaces with Material-UI</li>
            <li>Integrated third-party APIs and services for enhanced functionality</li>
            <li>Maintained code quality through testing and version control best practices</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CVPage;