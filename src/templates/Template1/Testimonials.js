import React from "react";
import "./Template1.css";

function Testimonials({ data }) {
  return (
    <section className="t1-testimonials" id="testimonials">
      <div className="t1-container">
        <h2 className="t1-section-title">Testimonials</h2>
        <div className="t1-testimonials-grid">
          {data.testimonials.map((testimonial, index) => (
            <div key={index} className="t1-testimonial-card">
              <p className="t1-quote">"{testimonial.quote}"</p>
              <div className="t1-client-info">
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
