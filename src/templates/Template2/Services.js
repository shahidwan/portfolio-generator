import React from "react";
import "./Template2.css";

function Services({ data }) {
  return (
    <section className="t2-services" id="services">
      <div className="t2-container">
        <h2 className="t2-section-title">Services</h2>
        <div className="t2-services-grid">
          {data.services.map((service, index) => (
            <div key={index} className="t2-service-card">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
