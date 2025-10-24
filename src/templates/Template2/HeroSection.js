import React from "react";
import "./Template2.css";

function HeroSection({ data }) {
  return (
    <section className="t2-hero">
      <div className="t2-hero-content">
        <div className="t2-hero-text">
          <h1 className="t2-name">{data.name}</h1>
          <h2 className="t2-title">{data.title}</h2>
          <p className="t2-tagline">{data.tagline}</p>
          <div className="t2-social-links">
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
        <div className="t2-hero-image">
          <img src={data.profileImage} alt={data.name} />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
