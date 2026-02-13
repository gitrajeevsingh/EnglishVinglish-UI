import axios from 'axios';

// Mock data for development
const mockDailyChallenge = {
  type: 'word',
  content: 'Serendipity',
  meaning: 'The occurrence of events by chance in a happy or beneficial way.',
  example: 'Finding that perfect job was pure serendipity.',
  audioUrl: '/audio/serendipity.mp3'
};

const mockFlashcards = {
  general: [
    {
      word: 'Ephemeral',
      meaning: 'Lasting for a very short time.',
      example: 'Social media trends are often ephemeral.',
      pronunciationUrl: '/audio/ephemeral.mp3'
    },
    {
      word: 'Resilience',
      meaning: 'The capacity to recover quickly from difficulties.',
      example: 'Her resilience helped her overcome many challenges.',
      pronunciationUrl: '/audio/resilience.mp3'
    }
  ],
  business: [
    {
      word: 'Synergy',
      meaning: 'The interaction of two or more organizations to produce a combined effect greater than the sum of their separate effects.',
      example: 'The merger created significant synergy between the two companies.',
      pronunciationUrl: '/audio/synergy.mp3'
    }
  ]
};

const mockThematicWords = {
  Travel: [
    {
      word: 'Wanderlust',
      meaning: 'A strong desire to travel and explore the world.',
      example: 'Her wanderlust led her to visit 30 countries before turning 30.',
      pronunciationUrl: '/audio/wanderlust.mp3'
    },
    {
      word: 'Sojourn',
      meaning: 'A temporary stay.',
      example: 'His sojourn in Paris was brief but memorable.',
      pronunciationUrl: '/audio/sojourn.mp3'
    }
  ],
  Business: [
    {
      word: 'Entrepreneurial',
      meaning: 'Having the characteristics of an entrepreneur; risk-taking and innovative.',
      example: 'Her entrepreneurial spirit helped her start a successful startup.',
      pronunciationUrl: '/audio/entrepreneurial.mp3'
    }
  ]
};

class LearningService {
  // Daily Challenge API
  async getDailyChallenge() {
    try {
      // In production, replace with actual API call
      // const response = await axios.get('/api/learning/daily-challenge');
      // return response.data;
      return mockDailyChallenge;
    } catch (error) {
      console.error('Error fetching daily challenge:', error);
      return null;
    }
  }

  // Flashcards Management
  async getFlashcardsByTopic(topic) {
    try {
      // In production, replace with actual API call
      // const response = await axios.get(`/api/learning/flashcards?topic=${topic}`);
      // return response.data;
      return mockFlashcards[topic] || mockFlashcards['general'];
    } catch (error) {
      console.error('Error fetching flashcards:', error);
      return [];
    }
  }

  // Thematic Word Lists
  async getThematicWordList(theme) {
    try {
      // In production, replace with actual API call
      // const response = await axios.get(`/api/learning/themes/${theme}`);
      // return response.data;
      return mockThematicWords[theme] || [];
    } catch (error) {
      console.error('Error fetching thematic word list:', error);
      return [];
    }
  }

  // Audio Pronunciation
  async getPronunciation(word) {
    try {
      // In production, replace with actual API call
      const response = await axios.get(`/api/learning/pronunciation/${word}`);
      return response.data.audioUrl;
    } catch (error) {
      console.error('Error fetching pronunciation:', error);
      return null;
    }
  }
}

export default new LearningService();