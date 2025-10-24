import React from "react";
import "./Template2.css";

function Testimonials({ data }) {
  return (
    <section className="t2-testimonials" id="testimonials">
      <div className="t2-container">
        <h2 className="t2-section-title">Testimonials</h2>
        <div className="t2-testimonials-grid">
          {data.testimonials.map((testimonial, index) => (
            <div key={index} className="t2-testimonial-card">
              <p className="t2-quote">"{testimonial.quote}"</p>
              <div className="t2-client-info">
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
