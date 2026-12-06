function ProjectCard({ title, description, tech, liveLink, codeLink }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p className="project-description">{description}</p>

      <ul className="project-tech">
        {tech.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="project-links">
        <a href={liveLink} target="_blank" rel="noreferrer" className="btn btn-primary">
          Live Demo
        </a>
        <a href={codeLink} target="_blank" rel="noreferrer" className="btn btn-outline">
          Code
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;