import { useState } from "react";
import "../styles/contact.css";

function Contact() {
  // State: values that can change while the page is open
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const links = [
    { label: "GitHub", url: "https://github.com/tiwariayush92004" },
    { label: "LinkedIn", url: "https://linkedin.com/in/your-username" },
    { label: "Email", url: "mailto:your-email@example.com" },
  ];

  // Runs every time the user types in any field
  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  // Runs when the form is submitted
  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus("Please fill in all the fields.");
      return;
    }

    console.log("Form data:", formData);
    setStatus("Thank you! I will get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>

        <div className="contact-content">
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
            ></textarea>

            <button type="submit" className="btn btn-primary">
              Send Message
            </button>

            {status && <p className="form-status">{status}</p>}
          </form>

          <div className="contact-links">
            <p>You can also find me here:</p>
            <ul>
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.url} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;