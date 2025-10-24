import React from "react";
import "./Template2.css";

function Portfolio({ data }) {
  return (
    <section className="t2-portfolio" id="portfolio">
      <div className="t2-container">
        <h2 className="t2-section-title">Portfolio</h2>
        <div className="t2-portfolio-grid">
          {data.projects.map((project, index) => (
            <div key={index} className="t2-project-card">
              <div className="t2-project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="t2-project-info">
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
