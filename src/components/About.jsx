import "../styles/about.css";
import profile from "../assets/profile.png"

function About() {
  const details = [
    { label: "Name", value: "Ayush Tiwari" },
    { label: "Role", value: "Frontend Developer (Student)" },
    { label: "Learning", value: "MERN Stack" },
    { label: "Languages", value: "JavaScript, Python" },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className="about-content">
          <img src={profile} alt="Ayush Tiwari" className="about-image" />

          <div className="about-text">
            <p>
              Hi! I am a student who is learning web development. I enjoy
              building websites with React and I am currently learning the
              MERN stack to become a full stack developer.
            </p>
            <p>
              I like turning ideas into working projects. I am always learning
              new things and trying to improve my code with every project.
            </p>

            <ul className="about-details">
              {details.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}:</strong> {item.value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;