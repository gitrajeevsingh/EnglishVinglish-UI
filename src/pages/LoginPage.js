import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  EnvelopeIcon, 
  LockClosedIcon, 
  ExclamationCircleIcon 
} from '@heroicons/react/24/solid';
import { 
  FaGoogle, 
  FaLinkedin, 
  FaFacebook 
} from 'react-icons/fa';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { 
    login, 
    loginWithGoogle, 
    loginWithLinkedIn, 
    loginWithFacebook 
  } = useAuth();

  // Handle social login token from URL
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const token = searchParams.get('token');
    const error = searchParams.get('error');

    if (token) {
      // Store token in localStorage
      localStorage.setItem('token', token);
      
      // Redirect to home page
      navigate('/');
    }

    if (error) {
      setError({ 
        message: decodeURIComponent(error) || 'Social login failed', 
        status: 'social_login_error' 
      });
    }
  }, [location, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const userData = await login({ email, password });
      
      // Check user role and navigate accordingly
      if (userData.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error('Login Error Details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });

      const errorMessage = error.response?.data?.message || error.message;
      setError({ message: errorMessage, status: error.response?.status });
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (socialLoginMethod) => {
    try {
      setError(null);
      setIsLoading(true);
      
      await socialLoginMethod();
    } catch (error) {
      console.error('Social Login Error Details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        config: error.config
      });

      const errorMessage = error.response?.data?.message || 
                            error.message || 
                            'Social login failed. Please try again.';
      
      setError({ 
        message: errorMessage, 
        status: error.response?.status 
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-neutral-50 dark:bg-dark-background 
      text-neutral-900 dark:text-dark-text 
      transition-colors duration-300 ease-in-out">
      <div className="container mx-auto grid md:grid-cols-2 gap-8 p-4 max-w-5xl
        bg-white dark:bg-neutral-800 
        shadow-md dark:shadow-xl 
        rounded-xl 
        transition-colors duration-300 ease-in-out">
        {/* Left Column - Image/Illustration */}
        <div className="hidden md:flex items-center justify-center bg-primary-100 rounded-xl p-12">
          <img 
            src="/images/login.jpg" 
            alt="Login Illustration" 
            className="max-w-full h-auto"
          />
        </div>

        {/* Right Column - Login Form */}
        <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-md dark:shadow-xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-neutral-800 dark:text-dark-text mb-2">
              Welcome Back
            </h2>
            <p className="text-neutral-600 dark:text-dark-text">
              Sign in to continue to English Vinglish
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email Input */}
            <div>
              <label 
                htmlFor="email" 
                className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <EnvelopeIcon className="h-5 w-5 text-neutral-400" />
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="pl-10 block w-full px-4 py-3 border border-neutral-300 
                    rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                    text-neutral-900 dark:text-dark-text placeholder-neutral-500 dark:placeholder-dark-text"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label 
                htmlFor="password" 
                className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LockClosedIcon className="h-5 w-5 text-neutral-400" />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-10 block w-full px-4 py-3 border border-neutral-300 
                    rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                    text-neutral-900 dark:text-dark-text placeholder-neutral-500 dark:placeholder-dark-text"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-500 dark:text-dark-text hover:text-primary-600"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                />
                <label 
                  htmlFor="remember-me" 
                  className="ml-2 block text-sm text-neutral-700 dark:text-dark-text"
                >
                  Remember me
                </label>
              </div>
              <div>
                <Link 
                  to="/forgot-password" 
                  className="text-sm text-primary-600 dark:text-dark-text hover:text-primary-500"
                >
                  Forgot password?
                </Link>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900 border border-red-300 text-red-800 dark:text-red-200 px-4 py-3 rounded-lg flex items-center">
                <ExclamationCircleIcon className="h-6 w-6 mr-2 text-red-500" />
                <p className="text-sm">
                  {error.message || "Login failed. Please try again."}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-3 px-4 
                border border-transparent rounded-lg 
                text-white font-semibold 
                bg-primary-600 dark:bg-primary-700 hover:bg-primary-700 
                focus:outline-none focus:ring-2 focus:ring-primary-500
                disabled:opacity-50 disabled:cursor-not-allowed
                transition-colors duration-300"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>

            {/* Social Login Divider */}
            <div className="flex items-center my-4">
              <div className="flex-grow border-t border-neutral-300"></div>
              <span className="mx-4 text-neutral-500 dark:text-dark-text text-sm">or continue with</span>
              <div className="flex-grow border-t border-neutral-300"></div>
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => handleSocialLogin(loginWithGoogle)}
                className="flex items-center justify-center py-3 px-4 
                  border border-neutral-300 rounded-lg 
                  text-neutral-700 dark:text-dark-text hover:bg-neutral-100 dark:hover:bg-neutral-900
                  transition-colors duration-300"
              >
                <FaGoogle className="mr-2" /> Google
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin(loginWithLinkedIn)}
                className="flex items-center justify-center py-3 px-4 
                  border border-neutral-300 rounded-lg 
                  text-neutral-700 dark:text-dark-text hover:bg-neutral-100 dark:hover:bg-neutral-900
                  transition-colors duration-300"
              >
                <FaLinkedin className="mr-2" /> LinkedIn
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin(loginWithFacebook)}
                className="flex items-center justify-center py-3 px-4 
                  border border-neutral-300 rounded-lg 
                  text-neutral-700 dark:text-dark-text hover:bg-neutral-100 dark:hover:bg-neutral-900
                  transition-colors duration-300"
              >
                <FaFacebook className="mr-2" /> Facebook
              </button>
            </div>

            {/* Register Link */}
            <div className="text-center mt-6">
              <p className="text-sm text-neutral-600 dark:text-dark-text">
                Don't have an account?{' '}
                <Link 
                  to="/register" 
                  className="font-semibold text-primary-600 dark:text-dark-text hover:text-primary-700"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;