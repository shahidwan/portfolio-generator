import React from "react";
import "./Template1.css";

function Services({ data }) {
  return (
    <section className="t1-services" id="services">
      <div className="t1-container">
        <h2 className="t1-section-title">Services</h2>
        <div className="t1-services-grid">
          {data.services.map((service, index) => (
            <div key={index} className="t1-service-card">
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
