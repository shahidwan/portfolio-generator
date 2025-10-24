import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../services/api";
import "./PortfolioForm.css";

function PortfolioForm({ selectedTemplate }) {
  const navigate = useNavigate();
  const location = useLocation();
  const editData = location.state?.editData;
  const isEditing = location.state?.isEditing;

  const [formData, setFormData] = useState(
    editData || {
      template: selectedTemplate,
      // Hero Section
      name: "",
      title: "",
      tagline: "",
      profileImage: "",

      // About Me
      bio: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      github: "",
      twitter: "",

      // Skills
      skills: [""],

      // Services
      services: [
        { title: "", description: "" },
        { title: "", description: "" },
        { title: "", description: "" },
      ],

      // Portfolio Projects
      projects: [
        { title: "", image: "", description: "" },
        { title: "", image: "", description: "" },
        { title: "", image: "", description: "" },
      ],

      // Testimonials
      testimonials: [{ name: "", role: "", quote: "" }],

      // Blog
      blogTitle: "",
      blogSummary: "",

      // Contact
      contactMessage: "",
      contactEmail: "",
      contactPhone: "",
    }
  );

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleArrayChange = (index, value, field) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData((prev) => ({
      ...prev,
      [field]: newArray,
    }));
  };

  const handleObjectArrayChange = (index, key, value, field) => {
    const newArray = [...formData[field]];
    newArray[index][key] = value;
    setFormData((prev) => ({
      ...prev,
      [field]: newArray,
    }));
  };

  const addSkill = () => {
    setFormData((prev) => ({
      ...prev,
      skills: [...prev.skills, ""],
    }));
  };

  const removeSkill = (index) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  const addTestimonial = () => {
    if (formData.testimonials.length < 3) {
      setFormData((prev) => ({
        ...prev,
        testimonials: [...prev.testimonials, { name: "", role: "", quote: "" }],
      }));
    }
  };

  const removeTestimonial = (index) => {
    setFormData((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEditing && editData) {
        await api.updatePortfolio(editData.id, formData);
        alert("Portfolio updated successfully!");
      } else {
        await api.createPortfolio(formData);
        alert("Portfolio created successfully!");
      }
      navigate("/professionals");
    } catch (error) {
      console.error("Error saving portfolio:", error);
      alert("Error saving portfolio. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="portfolio-form" onSubmit={handleSubmit}>
      {/* Hero Section */}
      <div className="form-section">
        <h3 className="section-title">Hero Section</h3>
        <div className="form-grid">
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="John Doe"
            />
          </div>
          <div className="form-group">
            <label>Professional Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Full Stack Developer"
            />
          </div>
          <div className="form-group full-width">
            <label>Tagline *</label>
            <input
              type="text"
              name="tagline"
              value={formData.tagline}
              onChange={handleChange}
              required
              placeholder="Building amazing web experiences"
            />
          </div>
          <div className="form-group full-width">
            <label>Profile Image URL *</label>
            <input
              type="url"
              name="profileImage"
              value={formData.profileImage}
              onChange={handleChange}
              required
              placeholder="https://example.com/image.jpg"
            />
          </div>
        </div>
      </div>

      {/* About Me Section */}
      <div className="form-section">
        <h3 className="section-title">About Me</h3>
        <div className="form-grid">
          <div className="form-group full-width">
            <label>Bio *</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              required
              rows="4"
              placeholder="Tell us about yourself..."
            />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="john@example.com"
            />
          </div>
          <div className="form-group">
            <label>Phone *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="+1 234 567 8900"
            />
          </div>
          <div className="form-group">
            <label>Location *</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              placeholder="New York, USA"
            />
          </div>
          <div className="form-group">
            <label>LinkedIn</label>
            <input
              type="url"
              name="linkedin"
              value={formData.linkedin}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/username"
            />
          </div>
          <div className="form-group">
            <label>GitHub</label>
            <input
              type="url"
              name="github"
              value={formData.github}
              onChange={handleChange}
              placeholder="https://github.com/username"
            />
          </div>
          <div className="form-group">
            <label>Twitter</label>
            <input
              type="url"
              name="twitter"
              value={formData.twitter}
              onChange={handleChange}
              placeholder="https://twitter.com/username"
            />
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="form-section">
        <h3 className="section-title">Skills</h3>
        {formData.skills.map((skill, index) => (
          <div key={index} className="dynamic-field">
            <input
              type="text"
              value={skill}
              onChange={(e) =>
                handleArrayChange(index, e.target.value, "skills")
              }
              placeholder={`Skill ${index + 1}`}
              required
            />
            {formData.skills.length > 1 && (
              <button
                type="button"
                onClick={() => removeSkill(index)}
                className="remove-btn"
              >
                Remove
              </button>
            )}
          </div>
        ))}
        <button type="button" onClick={addSkill} className="add-btn">
          + Add Skill
        </button>
      </div>

      {/* Services Section */}
      <div className="form-section">
        <h3 className="section-title">Services</h3>
        {formData.services.map((service, index) => (
          <div key={index} className="service-group">
            <h4>Service {index + 1}</h4>
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                value={service.title}
                onChange={(e) =>
                  handleObjectArrayChange(
                    index,
                    "title",
                    e.target.value,
                    "services"
                  )
                }
                required
                placeholder="Web Development"
              />
            </div>
            <div className="form-group">
              <label>Description *</label>
              <textarea
                value={service.description}
                onChange={(e) =>
                  handleObjectArrayChange(
                    index,
                    "description",
                    e.target.value,
                    "services"
                  )
                }
                required
                rows="3"
                placeholder="Description of the service..."
              />
            </div>
          </div>
        ))}
      </div>

      {/* Portfolio Projects Section */}
      <div className="form-section">
        <h3 className="section-title">Portfolio Projects</h3>
        {formData.projects.map((project, index) => (
          <div key={index} className="project-group">
            <h4>Project {index + 1}</h4>
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                value={project.title}
                onChange={(e) =>
                  handleObjectArrayChange(
                    index,
                    "title",
                    e.target.value,
                    "projects"
                  )
                }
                required
                placeholder="E-commerce Website"
              />
            </div>
            <div className="form-group">
              <label>Image URL *</label>
              <input
                type="url"
                value={project.image}
                onChange={(e) =>
                  handleObjectArrayChange(
                    index,
                    "image",
                    e.target.value,
                    "projects"
                  )
                }
                required
                placeholder="https://example.com/project.jpg"
              />
            </div>
            <div className="form-group">
              <label>Description *</label>
              <textarea
                value={project.description}
                onChange={(e) =>
                  handleObjectArrayChange(
                    index,
                    "description",
                    e.target.value,
                    "projects"
                  )
                }
                required
                rows="3"
                placeholder="Project description..."
              />
            </div>
          </div>
        ))}
      </div>

      {/* Testimonials Section */}
      <div className="form-section">
        <h3 className="section-title">Testimonials (1-3)</h3>
        {formData.testimonials.map((testimonial, index) => (
          <div key={index} className="testimonial-group">
            <h4>Testimonial {index + 1}</h4>
            <div className="form-grid">
              <div className="form-group">
                <label>Client Name *</label>
                <input
                  type="text"
                  value={testimonial.name}
                  onChange={(e) =>
                    handleObjectArrayChange(
                      index,
                      "name",
                      e.target.value,
                      "testimonials"
                    )
                  }
                  required
                  placeholder="Jane Smith"
                />
              </div>
              <div className="form-group">
                <label>Client Role *</label>
                <input
                  type="text"
                  value={testimonial.role}
                  onChange={(e) =>
                    handleObjectArrayChange(
                      index,
                      "role",
                      e.target.value,
                      "testimonials"
                    )
                  }
                  required
                  placeholder="CEO at Company"
                />
              </div>
              <div className="form-group full-width">
                <label>Quote *</label>
                <textarea
                  value={testimonial.quote}
                  onChange={(e) =>
                    handleObjectArrayChange(
                      index,
                      "quote",
                      e.target.value,
                      "testimonials"
                    )
                  }
                  required
                  rows="3"
                  placeholder="The testimonial text..."
                />
              </div>
            </div>
            {formData.testimonials.length > 1 && (
              <button
                type="button"
                onClick={() => removeTestimonial(index)}
                className="remove-btn"
              >
                Remove Testimonial
              </button>
            )}
          </div>
        ))}
        {formData.testimonials.length < 3 && (
          <button type="button" onClick={addTestimonial} className="add-btn">
            + Add Testimonial
          </button>
        )}
      </div>

      {/* Blog Section */}
      <div className="form-section">
        <h3 className="section-title">Blog (Optional)</h3>
        <div className="form-grid">
          <div className="form-group full-width">
            <label>Blog Title</label>
            <input
              type="text"
              name="blogTitle"
              value={formData.blogTitle}
              onChange={handleChange}
              placeholder="My Latest Thoughts"
            />
          </div>
          <div className="form-group full-width">
            <label>Blog Summary</label>
            <textarea
              name="blogSummary"
              value={formData.blogSummary}
              onChange={handleChange}
              rows="3"
              placeholder="A brief summary of your blog..."
            />
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="form-section">
        <h3 className="section-title">Contact</h3>
        <div className="form-grid">
          <div className="form-group full-width">
            <label>Contact Message *</label>
            <textarea
              name="contactMessage"
              value={formData.contactMessage}
              onChange={handleChange}
              required
              rows="3"
              placeholder="Let's work together..."
            />
          </div>
          <div className="form-group">
            <label>Contact Email *</label>
            <input
              type="email"
              name="contactEmail"
              value={formData.contactEmail}
              onChange={handleChange}
              required
              placeholder="contact@example.com"
            />
          </div>
          <div className="form-group">
            <label>Contact Phone *</label>
            <input
              type="tel"
              name="contactPhone"
              value={formData.contactPhone}
              onChange={handleChange}
              required
              placeholder="+1 234 567 8900"
            />
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="submit-btn" disabled={loading}>
          {loading
            ? "Saving..."
            : isEditing
            ? "Update Portfolio"
            : "Create Portfolio"}
        </button>
      </div>
    </form>
  );
}

export default PortfolioForm;
