function AboutPage() {
  return (
    <div>
      <div className="portfolio-header">
        <h1 className="portfolio-title">About Me</h1>
        <p className="portfolio-subtitle">Passionate Developer & Technology Enthusiast</p>
      </div>

      <div className="card">
        <h2>👨‍💻 Professional Background</h2>
        <p>
          I'm a dedicated full-stack developer with expertise in modern web technologies and IoT solutions. 
          My passion lies in creating innovative applications that solve real-world problems through 
          cutting-edge technology.
        </p>
      </div>

      <div className="card">
        <h2>🎯 Core Expertise</h2>
        <div style={{ textAlign: 'left', maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>Frontend Development</h3>
            <p>Crafting responsive, user-friendly interfaces with React.js, Material-UI, and TailwindCSS</p>
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>Backend Development</h3>
            <p>Building robust APIs and server applications using Node.js, Express.js, and PostgreSQL</p>
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>IoT & Hardware</h3>
            <p>Developing smart solutions with Raspberry Pi and Arduino for automation projects</p>
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h3>Cloud & DevOps</h3>
            <p>Deploying scalable applications on AWS with Docker containerization</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>🚀 What Drives Me</h2>
        <p>
          I believe in the power of technology to transform ideas into reality. Whether it's building 
          a seamless web application or programming a Raspberry Pi to automate everyday tasks, 
          I'm always excited to tackle new challenges and learn emerging technologies.
        </p>
      </div>

      <div className="card">
        <h2>📈 Continuous Learning</h2>
        <p>
          Technology evolves rapidly, and so do I. I'm constantly exploring new frameworks, 
          tools, and methodologies to stay at the forefront of development practices and 
          deliver exceptional solutions.
        </p>
      </div>
    </div>
  );
}

export default AboutPage;