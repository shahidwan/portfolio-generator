import React from "react";
import "./Template2.css";

function AboutMe({ data }) {
  return (
    <section className="t2-about" id="about">
      <div className="t2-container">
        <h2 className="t2-section-title">About Me</h2>
        <div className="t2-about-content">
          <div className="t2-about-text">
            <p>{data.bio}</p>
            <div className="t2-contact-info">
              <div className="t2-info-item">
                <strong>Email:</strong> {data.email}
              </div>
              <div className="t2-info-item">
                <strong>Phone:</strong> {data.phone}
              </div>
              <div className="t2-info-item">
                <strong>Location:</strong> {data.location}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
