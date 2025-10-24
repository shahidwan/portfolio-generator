import React from "react";
import "./Template1.css";

function Portfolio({ data }) {
  return (
    <section className="t1-portfolio" id="portfolio">
      <div className="t1-container">
        <h2 className="t1-section-title">Portfolio</h2>
        <div className="t1-portfolio-grid">
          {data.projects.map((project, index) => (
            <div key={index} className="t1-project-card">
              <div className="t1-project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="t1-project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
