import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [count, setCount] = useState(0);

  const technologies = [
    {
      name: 'React.js',
      icon: '⚛️',
      description: 'Modern frontend framework for building interactive user interfaces'
    },
    {
      name: 'Node.js',
      icon: '🟢',
      description: 'JavaScript runtime for building scalable backend applications'
    },
    {
      name: 'PostgreSQL',
      icon: '🐘',
      description: 'Advanced relational database for complex data operations'
    },
    {
      name: 'JavaScript',
      icon: '💛',
      description: 'Core programming language for web development'
    },
    {
      name: 'TypeScript',
      icon: '🔷',
      description: 'Typed JavaScript for better code quality and developer experience'
    },
    {
      name: 'Express.js',
      icon: '🚀',
      description: 'Fast, minimalist web framework for Node.js applications'
    },
    {
      name: 'Material-UI',
      icon: '🎨',
      description: 'React components implementing Google\'s Material Design'
    },
    {
      name: 'TailwindCSS',
      icon: '🌊',
      description: 'Utility-first CSS framework for rapid UI development'
    },
    {
      name: 'Git',
      icon: '📝',
      description: 'Version control system for tracking code changes'
    },
    {
      name: 'AWS',
      icon: '☁️',
      description: 'Cloud computing platform for scalable applications'
    },
    {
      name: 'Docker',
      icon: '🐳',
      description: 'Containerization platform for consistent deployments'
    },
    {
      name: 'Raspberry Pi',
      icon: '🍓',
      description: 'IoT development with Linux-based single-board computers'
    },
    {
      name: 'Arduino',
      icon: '🔧',
      description: 'Microcontroller programming for hardware automation projects'
    }
  ];

  return (
    <div>
      <div className="portfolio-header">
        <h1 className="portfolio-title">CV & Project Portfolio</h1>
        <p className="portfolio-subtitle">Full-Stack Developer & IoT Enthusiast</p>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/projects" className="cta-button">View Projects</Link>
          <Link to="/cv" className="cta-button secondary">Download CV</Link>
          <Link to="/contact" className="cta-button secondary">Get In Touch</Link>
        </div>
      </div>

      <section>
        <h2 className="section-title">Technologies I Work With</h2>
        <div className="tech-grid">
          {technologies.map((tech, index) => (
            <div key={index} className="tech-card">
              <span className="tech-icon">{tech.icon}</span>
              <h3 className="tech-name">{tech.name}</h3>
              <p className="tech-description">{tech.description}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="card">
        <h2>Interactive Demo</h2>
        <button onClick={() => setCount((count) => count + 1)}>
          Clicked {count} times
        </button>
        <p>
          This portfolio demonstrates my expertise in modern web development and IoT programming.
        </p>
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

      <p className="read-the-docs">
        Explore my projects and experience in web development and IoT innovation
      </p>
    </div>
  );
};

export default HomePage;