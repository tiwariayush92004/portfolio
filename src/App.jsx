import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About"
import Skills from "./components/Skills";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Skills />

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