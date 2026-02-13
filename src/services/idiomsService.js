import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const idiomsService = {
  async getIdioms(params = {}) {
    try {
      const { 
        search = '', 
        category = 'all', 
        difficulty = 'all', 
        type = 'all', 
        premiumOnly = false,
        page = 1,
        limit = 10
      } = params;

      const response = await axios.get(`${BASE_URL}/idioms`, {
        params: {
          search,
          category,
          difficulty,
          type,
          premiumOnly,
          page,
          limit
        }
      });
      return {
        data: response.data.idioms,
        total: response.data.total,
        page: response.data.page,
        totalPages: response.data.totalPages
      };
    } catch (error) {
      console.error('Error fetching idioms:', error);
      throw error;
    }
  },

  async getIdiomOfTheDay() {
    try {
      const response = await axios.get(`${BASE_URL}/idioms/daily`);
      return { data: response.data };
    } catch (error) {
      console.error('Error fetching idiom of the day:', error);
      throw error;
    }
  },

  async generateAISentence(phrase) {
    try {
      const response = await axios.post(`${BASE_URL}/idioms/generate-sentence`, { phrase });
      return { data: { sentence: response.data.sentence } };
    } catch (error) {
      console.error('Error generating AI sentence:', error);
      throw error;
    }
  },

  async toggleLearnedIdiom(idiomId, userId) {
    try {
      const response = await axios.post(`${BASE_URL}/idioms/toggle-learned`, { 
        idiomId, 
        userId 
      });
      return response.data;
    } catch (error) {
      console.error('Error toggling learned idiom:', error);
      throw error;
    }
  }
};

export default idiomsService;