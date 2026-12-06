import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About"

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />

      <section id="skills" className="section">
        <div className="container">
          <h2 className="section-title">Skills</h2>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="container">
          <h2 className="section-title">Projects</h2>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <h2 className="section-title">Contact</h2>
        </div>
      </section>
    </div>
  );
}

export default App;