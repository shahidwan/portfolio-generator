import React from "react";
import "./Template1.css";

function Footer({ data }) {
  return (
    <footer className="t1-footer">
      <div className="t1-container">
        <p>
          &copy; {new Date().getFullYear()} {data.name}. All rights reserved.
        </p>
        <div className="t1-footer-links">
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
    </footer>
  );
}

export default Footer;
