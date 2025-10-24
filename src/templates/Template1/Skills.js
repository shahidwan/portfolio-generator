import React from "react";
import "./Template1.css";

function Skills({ data }) {
  return (
    <section className="t1-skills" id="skills">
      <div className="t1-container">
        <h2 className="t1-section-title">Skills</h2>
        <div className="t1-skills-grid">
          {data.skills.map((skill, index) => (
            <div key={index} className="t1-skill-item">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
