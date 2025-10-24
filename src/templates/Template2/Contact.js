import React from "react";
import "./Template2.css";

function Contact({ data }) {
  return (
    <section className="t2-contact" id="contact">
      <div className="t2-container">
        <h2 className="t2-section-title">Get In Touch</h2>
        <div className="t2-contact-content">
          <p className="t2-contact-message">{data.contactMessage}</p>
          <div className="t2-contact-details">
            <div className="t2-contact-item">
              <strong>Email:</strong>{" "}
              <a href={`mailto:${data.contactEmail}`}>{data.contactEmail}</a>
            </div>
            <div className="t2-contact-item">
              <strong>Phone:</strong>{" "}
              <a href={`tel:${data.contactPhone}`}>{data.contactPhone}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
