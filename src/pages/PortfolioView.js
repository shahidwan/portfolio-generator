import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./PortfolioView.css";

// Template 1 Components
import Template1Hero from "../templates/Template1/HeroSection";
import Template1About from "../templates/Template1/AboutMe";
import Template1Skills from "../templates/Template1/Skills";
import Template1Services from "../templates/Template1/Services";
import Template1Portfolio from "../templates/Template1/Portfolio";
import Template1Testimonials from "../templates/Template1/Testimonials";
import Template1Blog from "../templates/Template1/Blog";
import Template1Contact from "../templates/Template1/Contact";
import Template1Footer from "../templates/Template1/Footer";

// Template 2 Components
import Template2Hero from "../templates/Template2/HeroSection";
import Template2About from "../templates/Template2/AboutMe";
import Template2Skills from "../templates/Template2/Skills";
import Template2Services from "../templates/Template2/Services";
import Template2Portfolio from "../templates/Template2/Portfolio";
import Template2Testimonials from "../templates/Template2/Testimonials";
import Template2Blog from "../templates/Template2/Blog";
import Template2Contact from "../templates/Template2/Contact";
import Template2Footer from "../templates/Template2/Footer";

function PortfolioView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);

  console.log("PortfolioView component mounted with id:", id);

  useEffect(() => {
    fetchPortfolio();
  }, [id]);

  const fetchPortfolio = async () => {
    try {
      const data = await api.getPortfolioById(id);
      console.log("API response received:", data);
      setPortfolio(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching portfolio:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading portfolio...</p>
      </div>
    );
  }

  if (!portfolio) {
    return (
      <div className="error-container">
        <h2>Portfolio not found</h2>
        <button
          onClick={() => navigate("/professionals")}
          className="btn-primary"
        >
          Back to List
        </button>
      </div>
    );
  }

  const renderTemplate = () => {
    if (portfolio.template === "template1") {
      return (
        <>
          <Template1Hero data={portfolio} />
          <Template1About data={portfolio} />
          <Template1Skills data={portfolio} />
          <Template1Services data={portfolio} />
          <Template1Portfolio data={portfolio} />
          <Template1Testimonials data={portfolio} />
          <Template1Blog data={portfolio} />
          <Template1Contact data={portfolio} />
          <Template1Footer data={portfolio} />
        </>
      );
    } else {
      return (
        <>
          <Template2Hero data={portfolio} />
          <Template2About data={portfolio} />
          <Template2Skills data={portfolio} />
          <Template2Services data={portfolio} />
          <Template2Portfolio data={portfolio} />
          <Template2Testimonials data={portfolio} />
          <Template2Blog data={portfolio} />
          <Template2Contact data={portfolio} />
          <Template2Footer data={portfolio} />
        </>
      );
    }
  };

  return (
    <div className="portfolio-view">
      <button
        onClick={() => navigate("/professionals")}
        className="back-to-list"
      >
        ← Back to List
      </button>
      {renderTemplate()}
    </div>
  );
}

export default PortfolioView;
