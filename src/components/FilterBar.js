import React, { useState } from "react";
import "./FilterBar.css";

function FilterBar({ onFilter }) {
  const [filters, setFilters] = useState({
    skill: "",
    role: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const handleReset = () => {
    const resetFilters = { skill: "", role: "" };
    setFilters(resetFilters);
    onFilter(resetFilters);
  };

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <input
          type="text"
          name="skill"
          placeholder="Filter by skill (e.g., React, Node.js)"
          value={filters.skill}
          onChange={handleChange}
        />
      </div>
      <div className="filter-group">
        <input
          type="text"
          name="role"
          placeholder="Filter by role (e.g., Developer, Designer)"
          value={filters.role}
          onChange={handleChange}
        />
      </div>
      <button onClick={handleReset} className="reset-btn">
        Reset Filters
      </button>
    </div>
  );
}

export default FilterBar;
