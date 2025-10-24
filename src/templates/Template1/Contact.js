import React from "react";
import "./Template1.css";

function Contact({ data }) {
  return (
    <section className="t1-contact" id="contact">
      <div className="t1-container">
        <h2 className="t1-section-title">Get In Touch</h2>
        <div className="t1-contact-content">
          <p className="t1-contact-message">{data.contactMessage}</p>
          <div className="t1-contact-details">
            <div className="t1-contact-item">
              <strong>Email:</strong>{" "}
              <a href={`mailto:${data.contactEmail}`}>{data.contactEmail}</a>
            </div>
            <div className="t1-contact-item">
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
