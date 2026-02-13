// src/contexts/AuthContext.js
import React, { createContext, useContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { authService } from '../services/api';
import { 
  loginStart, 
  loginSuccess, 
  loginFailure, 
  logout as logoutAction 
} from '../redux/authSlice';

// Create the AuthContext
export const AuthContext = createContext();

// AuthProvider component to wrap the app and provide authentication state
export const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, isLoading } = useSelector(state => state.auth);

  // Login method
  const login = async (credentials) => {
    dispatch(loginStart());
    try {
      const response = await authService.login(credentials);
      const userData = response.data;
      console.log('User Data:', userData);
      
      // Ensure a consistent user object structure
      const userWithUsername = { 
        ...userData, 
        username: userData.username || userData.email || 'User',
        token: userData.token || null
      };
      
      dispatch(loginSuccess(userWithUsername));
      return userWithUsername;
    } catch (error) {
      dispatch(loginFailure(error.message));
      throw error;
    }
  };

  // Logout method
  const logout = () => {
    dispatch(logoutAction());
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      isLoading, 
      login, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);