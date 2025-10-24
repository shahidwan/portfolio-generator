import axios from "axios";

const API_URL = "http://localhost:5000";

const api = {
  // Get all portfolios
  getAllPortfolios: async () => {
    try {
      const response = await axios.get(`${API_URL}/portfolios`);
      return response.data;
    } catch (error) {
      console.error("Error fetching portfolios:", error);
      throw error;
    }
  },

  // Get single portfolio by ID
  getPortfolioById: async (id) => {
    try {
      const response = await axios.get(`${API_URL}/portfolios/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching portfolio:", error);
      throw error;
    }
  },

  // Create new portfolio
  createPortfolio: async (portfolioData) => {
    try {
      const response = await axios.post(`${API_URL}/portfolios`, portfolioData);
      return response.data;
    } catch (error) {
      console.error("Error creating portfolio:", error);
      throw error;
    }
  },

  // Update portfolio
  updatePortfolio: async (id, portfolioData) => {
    try {
      const response = await axios.put(
        `${API_URL}/portfolios/${id}`,
        portfolioData
      );
      return response.data;
    } catch (error) {
      console.error("Error updating portfolio:", error);
      throw error;
    }
  },

  // Delete portfolio
  deletePortfolio: async (id) => {
    try {
      const response = await axios.delete(`${API_URL}/portfolios/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error deleting portfolio:", error);
      throw error;
    }
  },
};

export default api;
