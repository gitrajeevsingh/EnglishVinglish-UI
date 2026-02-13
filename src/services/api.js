// src/services/api.js
import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/authSlice';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

// Create an Axios instance with base configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,  // Important for cookies and CORS
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000
});

// Add a more robust token retrieval method
const getAuthToken = () => {
  try {
    // First, try to get token from Redux store
    const state = store.getState();
    if (state.auth.user && state.auth.user.token) {
      return state.auth.user.token;
    }

    // Fallback to localStorage
    const userString = localStorage.getItem('user');
    if (!userString) {
      console.warn('No user item found in localStorage');
      return null;
    }

    const user = JSON.parse(userString);
    
    // Log detailed token information for debugging
    console.log('Token Retrieval Debug:', {
      userObject: user,
      tokenPresent: !!user.token,
      tokenType: typeof user.token
    });

    return user.token || null;
  } catch (error) {
    console.error('Error parsing user token:', error);
    return null;
  }
};

// Refresh token function
const refreshToken = async () => {
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || !user.refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await axios.post(`${API_BASE_URL}/auth/refresh-token`, {
      refreshToken: user.refreshToken
    });

    const { token, refreshToken: newRefreshToken } = response.data;
    
    // Update user in localStorage with new tokens
    const updatedUser = { 
      ...user, 
      token, 
      refreshToken: newRefreshToken 
    };
    localStorage.setItem('user', JSON.stringify(updatedUser));

    // Dispatch login success to update Redux store
    store.dispatch({
      type: 'auth/loginSuccess',
      payload: updatedUser
    });

    return token;
  } catch (error) {
    console.error('Token refresh failed:', error);
    store.dispatch(logout());
    window.location.href = '/login';
    return null;
  }
};

// Add an interceptor to include the auth token
api.interceptors.request.use((config) => {
  const token = getAuthToken();

  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  } else {
    console.warn('No authentication token available for request:', config.url);
  }

  return config;
}, (error) => {
  return Promise.reject(error);
});

// Add a response interceptor to handle token expiration
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If the error is due to token expiration and we haven't already tried to refresh
    if (
      error.response?.status === 401 && 
      error.response?.data?.message === 'Token expired' && 
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const newToken = await refreshToken();
        
        if (newToken) {
          // Retry the original request with the new token
          originalRequest.headers['Authorization'] = `Bearer ${newToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export const authService = {
  register: (username, email, password) => {
    console.log('Registering user:', { username, email });
    return api.post('/auth/register', {
      username,
      email,
      password
    });
  },
  login: (emailOrObject, password) => {
    let email, loginPassword;
    
    // Validate and prepare input
    if (typeof emailOrObject === 'object' && emailOrObject !== null) {
      email = emailOrObject.email;
      loginPassword = emailOrObject.password;
    } else {
      email = emailOrObject;
      loginPassword = password;
    }

    // Validate inputs
    if (!email || typeof email !== 'string') {
      throw new Error('Invalid email: Email must be a non-empty string');
    }

    if (!loginPassword || typeof loginPassword !== 'string') {
      throw new Error('Invalid password: Password must be a non-empty string');
    }

    // Trim and validate email format
    const trimmedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      throw new Error('Invalid email format');
    }

    return api.post('/auth/login', { 
      email: trimmedEmail, 
      password: loginPassword 
    });
  },
  getCurrentUser: () => {
    return api.get('/auth/current-user')
      .catch(error => {
        console.error('Get Current User Error:', {
          message: error.message,
          response: error.response?.data,
          status: error.response?.status
        });
        
        // Rethrow to allow caller to handle
        throw error;
      });
  },
  logout: () => {
    console.log('Logging out');
    localStorage.removeItem('user');
    return api.post('/auth/logout');
  },
  loginWithGoogle: () => {
    const googleAuthUrl = `${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/auth/google`;
    
    window.location.href = googleAuthUrl;
    
    return Promise.resolve();
  },

  loginWithLinkedIn: () => {
    const linkedInAuthUrl = `${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/auth/linkedin`;
    
    window.location.href = linkedInAuthUrl;
    
    return Promise.resolve();
  },

  loginWithFacebook: () => {
    const facebookAuthUrl = `${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/auth/facebook`;
    
    window.location.href = facebookAuthUrl;
    
    return Promise.resolve();
  },
};

export const idiomsService = {
  getIdioms: async (params = {}) => {
    const userString = localStorage.getItem('user');
    
    try {
      if (userString) {
        try {
          const response = await api.get('/idioms/user', { params });
          return response.data;
        } catch (userError) {
          console.warn('Error fetching user idioms, falling back to public idioms:', userError);
          const publicResponse = await api.get('/idioms', { params });
          return publicResponse.data;
        }
      }
      
      const response = await api.get('/idioms', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching idioms:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });

      return {
        data: [],
        total: 0,
        page: 1,
        totalPages: 0
      };
    }
  },

  markIdiomLearned: async (idiomId) => {
    try {
      const response = await api.post('/idioms/remembered', { 
        idiomId, 
        remembered: true 
      });
      return response.data;
    } catch (error) {
      console.error('Error marking idiom as learned:', error);
      throw error;
    }
  },

  getRememberedIdioms: async () => {
    try {
      const response = await api.get('/idioms/remembered');
      return response.data.remembered;
    } catch (error) {
      console.error('Error fetching remembered idioms:', error);
      throw error;
    }
  },

  generateAISentence: async (idiom) => {
    try {
      const response = await api.post('/idioms/ai-sentence', { idiom });
      return response.data;
    } catch (error) {
      console.error('Error generating AI sentence:', error);
      throw error;
    }
  },

  getIdiomOfTheDay: async () => {
    try {
      const response = await api.get('/idioms/daily');
      return response.data;
    } catch (error) {
      console.error('Error fetching idiom of the day:', error);
      throw error;
    }
  }
};

export const vocabularyService = {
  getWords: (params = {}) => {
    console.log('Fetching vocabulary words with params:', params);
    return api.get('/vocabulary', { params });
  },
  getWordById: (id) => {
    console.log('Fetching vocabulary word by id:', id);
    return api.get(`/vocabulary/${id}`);
  },
  markWordLearned: (wordId) => {
    console.log('Marking vocabulary word as learned:', wordId);
    return api.post(`/vocabulary/learn`, { wordId });
  },
};

export const businessEnglishService = {
  getTopics: (params = {}) => {
    console.log('Fetching business english topics with params:', params);
    return api.get('/business-english', { params });
  },
  getTopicById: (id) => {
    console.log('Fetching business english topic by id:', id);
    return api.get(`/business-english/${id}`);
  },
  markTopicLearned: (topicId) => {
    console.log('Marking business english topic as learned:', topicId);
    return api.post(`/business-english/learn`, { topicId });
  },
};

export const adminService = {
  addIdiom: (idiomData) => {
    console.log('Adding new idiom:', idiomData);
    return api.post('/admin/idioms', idiomData);
  },
  addVocabulary: (vocabularyData) => {
    console.log('Adding new vocabulary:', vocabularyData);
    return api.post('/admin/vocabulary', vocabularyData);
  },
  addTest: (testData) => {
    console.log('Adding new test:', testData);
    return api.post('/admin/tests', testData);
  },
  getAllIdioms: () => {
    console.log('Fetching all idioms');
    return api.get('/admin/idioms');
  },
  getAllVocabulary: () => {
    console.log('Fetching all vocabulary');
    return api.get('/admin/vocabulary');
  },
  getAllTests: () => {
    console.log('Fetching all tests');
    return api.get('/admin/tests');
  }
};

export default api;
