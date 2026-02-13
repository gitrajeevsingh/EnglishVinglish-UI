import axios from 'axios';

/**
 * Update user profile
 * @param {Object} formData - Data to update in the user profile
 * @returns {Promise<Object>} Updated user object
 */
export const updateUserProfile = async (formData) => {
  try {
    const response = await axios.put('/api/user/profile', formData, {
      headers: {
        'Content-Type': 'application/json',
      }
    });
    return response.data;
  } catch (error) {
    console.error('Profile update error:', error.response?.data || error.message);
    throw error;
  }
};