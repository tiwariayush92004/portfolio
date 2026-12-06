import "../styles/hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <p className="hero-greeting">Hello, I am</p>
        <h1 className="hero-name">Ayush Tiwari</h1>
        <h2 className="hero-role">Frontend Developer</h2>
        <p className="hero-text">
          I am a student who loves building websites with React.
          I am learning the MERN stack and building projects to improve my skills.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a href="#contact" className="btn btn-outline">Contact Me</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;