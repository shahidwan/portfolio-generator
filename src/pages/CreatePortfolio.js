import React, { useState } from "react";
import TemplateSelection from "../components/TemplateSelection";
import PortfolioForm from "../components/PortfolioForm";
import "./CreatePortfolio.css";

function CreatePortfolio() {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(null);

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
  };

  const handleBackToTemplates = () => {
    setSelectedTemplate(null);
  };

  return (
    <div className="create-portfolio">
      <div className="container">
        {!selectedTemplate ? (
          <>
            <h1 className="page-title">Create Your Portfolio</h1>
            <p className="page-subtitle">Choose a template to get started</p>
            <TemplateSelection onSelectTemplate={handleTemplateSelect} />
          </>
        ) : (
          <>
            <div className="form-header">
              <button onClick={handleBackToTemplates} className="back-button">
                ← Back to Templates
              </button>
              <h2>Fill Your Portfolio Details</h2>
            </div>
            <PortfolioForm
              selectedTemplate={selectedTemplate}
              isEditing={isEditing}
              editData={editData}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default CreatePortfolio;
