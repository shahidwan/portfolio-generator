import React from "react";
import "./ProfileCard.css";

function ProfileCard({ portfolio, onView, onEdit, onDelete }) {
  return (
    <div className="profile-card">
      <div className="card-image">
        <img src={portfolio.profileImage} alt={portfolio.name} />
      </div>
      <div className="card-content">
        <h3>{portfolio.name}</h3>
        <p className="role">{portfolio.title}</p>
        <p className="bio">{portfolio.bio.substring(0, 100)}...</p>

        <div className="skills-preview">
          {portfolio.skills.slice(0, 3).map((skill, index) => (
            <span key={index} className="skill-tag">
              {skill}
            </span>
          ))}
          {portfolio.skills.length > 3 && (
            <span className="skill-tag">+{portfolio.skills.length - 3}</span>
          )}
        </div>

        <div className="card-actions">
          <button onClick={() => onView(portfolio.id)} className="view-btn">
            View Portfolio
          </button>
          <div className="action-buttons">
            <button onClick={() => onEdit(portfolio)} className="edit-btn">
              Edit
            </button>
            <button
              onClick={() => onDelete(portfolio.id)}
              className="delete-btn"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
