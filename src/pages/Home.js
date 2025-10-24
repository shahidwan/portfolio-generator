import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Portfolio Generator</h1>
          <p className="hero-subtitle">
            Create stunning professional portfolios in minutes with our dynamic
            template system
          </p>
          <div className="hero-buttons">
            <Link to="/create" className="btn btn-primary">
              Create Your Portfolio
            </Link>
            <Link to="/professionals" className="btn btn-secondary">
              View Examples
            </Link>
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2 className="section-title">Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Multiple Templates</h3>
            <p>
              Choose from professionally designed templates that suit your style
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Easy Form</h3>
            <p>
              Fill out a simple multi-section form with all your professional
              details
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Instant Preview</h3>
            <p>
              See your portfolio come to life instantly with real-time updates
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Filter & Search</h3>
            <p>Find professionals by skills, role, or other criteria easily</p>
          </div>
        </div>
      </div>

      <div className="cta-section">
        <h2>Ready to showcase your work?</h2>
        <p>
          Join hundreds of professionals who have created their portfolios with
          us
        </p>
        <Link to="/create" className="btn btn-large">
          Get Started Now
        </Link>
      </div>
    </div>
  );
}

export default Home;
