import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import CreatePortfolio from "./pages/CreatePortfolio";
import ProfessionalsList from "./pages/ProfessionalsList";
import PortfolioView from "./pages/PortfolioView";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              Portfolio Generator
            </Link>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className="nav-link">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/create" className="nav-link">
                  Create Portfolio
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/professionals" className="nav-link">
                  View Portfolios
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreatePortfolio />} />
          <Route path="/professionals" element={<ProfessionalsList />} />
          <Route path="/portfolio/:id" element={<PortfolioView />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
