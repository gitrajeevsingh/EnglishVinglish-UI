import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  UserCircleIcon, 
  PencilIcon, 
  EnvelopeIcon, 
  GlobeAltIcon, 
  AcademicCapIcon,
  CheckBadgeIcon,
  CogIcon,
  TrophyIcon,
  BookOpenIcon,
  LanguageIcon
} from '@heroicons/react/24/solid';
import { toast } from 'react-toastify';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

const updateUserProfile = async (profileData) => {
  try {
    const response = await api.put('/user/profile', profileData);
    return response.data;
  } catch (error) {
    console.error('Update profile error:', error.response?.data || error.message);
    throw error;
  }
};

const ProfilePage = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    bio: '',
    languageLevel: '',
    preferredLanguage: '',
    dailyGoal: 10,
    theme: 'light'
  });

  useEffect(() => {
    // Pre-fill form data if user exists
    if (user) {
      console.log('User data:', user);
      setFormData({
        fullName: user.fullName || '',
        email: user.email || '',
        username: user.username || '',
        bio: user.bio || '',
        profilePicture: user.profilePicture || '',
        languageLevel: user.languageLevel || 'Beginner',
        preferredLanguage: user.preferredLanguage || 'en',
        dailyGoal: user.dailyGoal || 10,
        theme: user.theme || 'light'
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    try {
      // Log the formData to see what's being sent
      console.log('Sending form data:', formData);
      
      const updatedUser = await updateUserProfile(formData);
      
      // Update user in Redux store and localStorage
      dispatch(loginSuccess({
        user: {
          ...user,
          ...updatedUser
        },
        token: updatedUser.token  // Include new token
      }));
      
      // Update token in local storage
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
      localStorage.setItem('user', JSON.stringify({
        ...currentUser,
        ...updatedUser,
        token: updatedUser.token
      }));
      
      toast.success('Profile updated successfully!', {
        position: "top-right",
        autoClose: 3000,
      });
      
      setIsEditing(false);
    } catch (error) {
      console.error('Profile update error:', error);
      
      // Check for token expiration
      if (error.response?.data?.message === 'Token expired') {
        toast.error('Your session has expired. Please log in again.', {
          position: "top-right",
          autoClose: 3000,
        });
        
        // Clear user data from local storage and Redux
        localStorage.removeItem('user');
        dispatch({ type: 'LOGOUT' });
        
        // Redirect to login page
        navigate('/login');
        return;
      }
      
      toast.error(`Failed to update profile: ${error.response?.data?.message || error.message}`, {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  if (!user) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 shadow-2xl rounded-2xl overflow-hidden">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-primary-500 to-primary-700 p-6 text-white">
          <div className="flex items-center space-x-6">
            <img 
              src={user.avatar || '/default-avatar.png'} 
              alt="Profile" 
              className="w-24 h-24 rounded-full border-4 border-white object-cover"
            />
            <div>
              <h2 className="text-2xl font-bold">{user.username}</h2>
              <p className="text-sm opacity-80 flex items-center">
                <CheckBadgeIcon className="w-5 h-5 mr-2 text-white" />
                {user.role}
              </p>
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="p-6">
          {isEditing ? (
            <div className="space-y-6">
              {/* Editing Form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="block w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="block w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Bio
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  className="block w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-primary-500 focus:border-primary-500"
                  rows="3"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Language Level
                  </label>
                  <select
                    name="languageLevel"
                    value={formData.languageLevel}
                    onChange={handleInputChange}
                    className="block w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Preferred Language
                  </label>
                  <select
                    name="preferredLanguage"
                    value={formData.preferredLanguage}
                    onChange={handleInputChange}
                    className="block w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="en">English</option>
                    <option value="hi">Hindi</option>
                    <option value="mr">Marathi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Daily Learning Goal
                  </label>
                  <input
                    type="number"
                    name="dailyGoal"
                    value={formData.dailyGoal}
                    onChange={handleInputChange}
                    min="1"
                    max="100"
                    className="block w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-4 mt-6">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center"
                >
                  <CogIcon className="w-5 h-5 mr-2" />
                  Save Changes
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Learning Progress Section */}
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <TrophyIcon className="w-6 h-6 mr-3 text-primary-500" />
                  Learning Progress
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <BookOpenIcon className="w-8 h-8 mx-auto text-primary-500 mb-2" />
                    <p className="text-sm text-gray-600 dark:text-gray-300">Words Learned</p>
                    <p className="text-lg font-bold">{user.totalWordsLearned || 0}</p>
                  </div>
                  <div className="text-center">
                    <LanguageIcon className="w-8 h-8 mx-auto text-primary-500 mb-2" />
                    <p className="text-sm text-gray-600 dark:text-gray-300">Idioms Learned</p>
                    <p className="text-lg font-bold">{user.totalIdiomsLearned || 0}</p>
                  </div>
                  <div className="text-center">
                    <AcademicCapIcon className="w-8 h-8 mx-auto text-primary-500 mb-2" />
                    <p className="text-sm text-gray-600 dark:text-gray-300">Quizzes</p>
                    <p className="text-lg font-bold">{user.completedQuizzes || 0}</p>
                  </div>
                  <div className="text-center">
                    <CheckBadgeIcon className="w-8 h-8 mx-auto text-primary-500 mb-2" />
                    <p className="text-sm text-gray-600 dark:text-gray-300">Learning Streak</p>
                    <p className="text-lg font-bold">{user.learningStreak || 0} days</p>
                  </div>
                </div>
              </div>

              {/* Profile Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                    Full Name
                  </p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                    <UserCircleIcon className="w-6 h-6 mr-3 text-primary-500" />
                    {user.fullName || 'Not set'}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                    Email Address
                  </p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                    <EnvelopeIcon className="w-6 h-6 mr-3 text-primary-500" />
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                    Language Level
                  </p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                    <GlobeAltIcon className="w-6 h-6 mr-3 text-primary-500" />
                    {user.languageLevel || 'Not set'}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                    Daily Learning Goal
                  </p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                    <AcademicCapIcon className="w-6 h-6 mr-3 text-primary-500" />
                    {user.dailyGoal || 10} words/day
                  </p>
                </div>
              </div>

              {user.bio && (
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                    Bio
                  </p>
                  <p className="text-base text-gray-700 dark:text-gray-300 italic">
                    "{user.bio}"
                  </p>
                </div>
              )}

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center"
                >
                  <PencilIcon className="w-5 h-5 mr-2" />
                  Edit Profile
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;