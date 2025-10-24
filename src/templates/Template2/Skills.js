import React from "react";
import "./Template2.css";

function Skills({ data }) {
  return (
    <section className="t2-skills" id="skills">
      <div className="t2-container">
        <h2 className="t2-section-title">Skills</h2>
        <div className="t2-skills-grid">
          {data.skills.map((skill, index) => (
            <div key={index} className="t2-skill-item">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
