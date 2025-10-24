import React from "react";
import "./Template1.css";

function AboutMe({ data }) {
  return (
    <section className="t1-about" id="about">
      <div className="t1-container">
        <h2 className="t1-section-title">About Me</h2>
        <div className="t1-about-content">
          <div className="t1-about-text">
            <p>{data.bio}</p>
            <div className="t1-contact-info">
              <div className="t1-info-item">
                <strong>Email:</strong> {data.email}
              </div>
              <div className="t1-info-item">
                <strong>Phone:</strong> {data.phone}
              </div>
              <div className="t1-info-item">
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
