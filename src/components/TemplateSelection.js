import React from "react";
import "./TemplateSelection.css";

function TemplateSelection({ onSelectTemplate }) {
  return (
    <div className="template-selection">
      <div className="templates-grid">
        <div
          className="template-card"
          onClick={() => onSelectTemplate("template1")}
        >
          <div className="template-preview template1-preview">
            <div className="preview-header">
              <div className="preview-circle"></div>
              <div className="preview-line"></div>
            </div>
            <div className="preview-content">
              <div className="preview-block gradient-block"></div>
              <div className="preview-blocks">
                <div className="preview-small-block"></div>
                <div className="preview-small-block"></div>
              </div>
            </div>
          </div>
          <h3>Modern Gradient</h3>
          <p>Colorful and vibrant design with smooth gradients</p>
          <button className="select-btn">Select Template</button>
        </div>

        <div
          className="template-card"
          onClick={() => onSelectTemplate("template2")}
        >
          <div className="template-preview template2-preview">
            <div className="preview-header dark-header">
              <div className="preview-circle"></div>
              <div className="preview-line"></div>
            </div>
            <div className="preview-content">
              <div className="preview-block dark-block"></div>
              <div className="preview-blocks">
                <div className="preview-small-block dark-small"></div>
                <div className="preview-small-block dark-small"></div>
              </div>
            </div>
          </div>
          <h3>Professional Dark</h3>
          <p>Elegant dark theme with professional aesthetics</p>
          <button className="select-btn">Select Template</button>
        </div>
      </div>
    </div>
  );
}

export default TemplateSelection;
