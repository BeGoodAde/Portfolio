import React from 'react';

const AboutPage = () => {
  return (
    <div>
      <div className="portfolio-header">
        <h1 className="portfolio-title">About Me</h1>
        <p className="portfolio-subtitle">Passionate Developer & Technology Enthusiast</p>
      </div>

      <div className="card">
        <h2>👨‍💻 Professional Background</h2>
        <p>
          I'm a dedicated full-stack developer with a passion for creating innovative web applications 
          and IoT solutions. My journey in technology spans from modern web frameworks to hardware 
          programming with microcontrollers.
        </p>
      </div>

      <div className="card">
        <h2>🎯 Core Expertise</h2>
        <div style={{ textAlign: 'left', maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>Frontend Development</h3>
            <p>Expert in React.js, TypeScript, and modern UI frameworks like Material-UI and TailwindCSS. 
            I create responsive, user-friendly interfaces with attention to performance and accessibility.</p>
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>Backend Development</h3>
            <p>Proficient in Node.js and Express.js for building robust APIs. Experience with PostgreSQL 
            for database design and management, ensuring scalable and efficient data solutions.</p>
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>IoT & Hardware</h3>
            <p>Hands-on experience with Raspberry Pi and Arduino for creating automation systems, 
            sensor networks, and innovative hardware solutions that bridge the digital and physical worlds.</p>
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>DevOps & Cloud</h3>
            <p>Skilled in AWS deployment, Docker containerization, and CI/CD pipelines. 
            I ensure smooth deployment and maintenance of applications in cloud environments.</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>🌟 What Drives Me</h2>
        <p>
          I'm passionate about solving complex problems through technology and creating solutions 
          that make a real impact. Whether it's building a seamless web application or programming 
          a Raspberry Pi for home automation, I love the challenge of bringing ideas to life through code.
        </p>
      </div>

      <div className="card">
        <h2>📚 Continuous Learning</h2>
        <p>
          Technology evolves rapidly, and I'm committed to staying current with the latest trends 
          and best practices. I regularly explore new frameworks, tools, and methodologies to 
          enhance my development skills and deliver better solutions.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;