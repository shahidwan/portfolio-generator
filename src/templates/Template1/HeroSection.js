import React from "react";
import "./Template1.css";

function HeroSection({ data }) {
  return (
    <section className="t1-hero">
      <div className="t1-hero-content">
        <div className="t1-hero-text">
          <h1 className="t1-name">{data.name}</h1>
          <h2 className="t1-title">{data.title}</h2>
          <p className="t1-tagline">{data.tagline}</p>
          <div className="t1-social-links">
            {data.linkedin && (
              <a href={data.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            )}
            {data.github && (
              <a href={data.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            )}
            {data.twitter && (
              <a href={data.twitter} target="_blank" rel="noopener noreferrer">
                Twitter
              </a>
            )}
          </div>
        </div>
        <div className="t1-hero-image">
          <img src={data.profileImage} alt={data.name} />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
