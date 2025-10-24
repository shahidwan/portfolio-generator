import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ProfileCard from "../components/ProfileCard";
import FilterBar from "../components/FilterBar";
import api from "../services/api";
import "./ProfessionalsList.css";

function ProfessionalsList() {
  const [portfolios, setPortfolios] = useState([]);
  const [filteredPortfolios, setFilteredPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPortfolios();
  }, []);

  const fetchPortfolios = async () => {
    try {
      const data = await api.getAllPortfolios();
      setPortfolios(data);
      setFilteredPortfolios(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching portfolios:", error);
      setLoading(false);
    }
  };

  const handleFilter = (filterCriteria) => {
    let filtered = [...portfolios];

    if (filterCriteria.skill && filterCriteria.skill !== "") {
      filtered = filtered.filter((portfolio) =>
        portfolio.skills.some((skill) =>
          skill.toLowerCase().includes(filterCriteria.skill.toLowerCase())
        )
      );
    }

    if (filterCriteria.role && filterCriteria.role !== "") {
      filtered = filtered.filter((portfolio) =>
        portfolio.title
          .toLowerCase()
          .includes(filterCriteria.role.toLowerCase())
      );
    }

    setFilteredPortfolios(filtered);
  };

  const handleViewPortfolio = (id) => {
    navigate(`/portfolio/${id}`);
  };

  const handleEdit = (portfolio) => {
    navigate("/create", { state: { editData: portfolio, isEditing: true } });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this portfolio?")) {
      try {
        await api.deletePortfolio(id);
        fetchPortfolios();
      } catch (error) {
        console.error("Error deleting portfolio:", error);
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading portfolios...</p>
      </div>
    );
  }

  return (
    <div className="professionals-list">
      <div className="container">
        <h1 className="page-title">Professional Portfolios</h1>
        <p className="page-subtitle">
          Browse through amazing portfolios created by talented professionals
        </p>

        <FilterBar onFilter={handleFilter} />

        {filteredPortfolios.length === 0 ? (
          <div className="no-results">
            <h3>No portfolios found</h3>
            <p>Try adjusting your filters or create your first portfolio!</p>
          </div>
        ) : (
          <div className="profiles-grid">
            {filteredPortfolios.map((portfolio) => (
              <ProfileCard
                key={portfolio.id}
                portfolio={portfolio}
                onView={handleViewPortfolio}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfessionalsList;
