import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  UserIcon, 
  EnvelopeIcon, 
  LockClosedIcon, 
  ExclamationCircleIcon 
} from '@heroicons/react/24/solid';
import { 
  FaGoogle, 
  FaLinkedin, 
  FaFacebook 
} from 'react-icons/fa';

function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { 
    register, 
    loginWithGoogle, 
    loginWithLinkedIn, 
    loginWithFacebook 
  } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    
    // Validation
    if (password !== confirmPassword) {
      setError({ message: 'Passwords do not match', type: 'validation' });
      setIsLoading(false);
      return;
    }

    try {
      await register(username, email, password);
      navigate('/');
    } catch (err) {
      setError({ 
        message: err.response?.data?.message || 'Registration failed', 
        type: 'server' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (socialLoginMethod) => {
    try {
      setError(null);
      setIsLoading(true);
      
      await socialLoginMethod();
    } catch (error) {
      setError({ 
        message: error.response?.data?.message || 'Social login failed', 
        type: 'social' 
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
      <div className="container mx-auto grid md:grid-cols-2 gap-8 p-4 max-w-5xl">
        {/* Left Column - Image/Illustration */}
        <div className="hidden md:flex items-center justify-center bg-primary-100 rounded-xl p-12">
          <img 
            src="/images/register.jpg" 
            alt="Register Illustration" 
            className="max-w-full h-auto"
          />
        </div>

        {/* Right Column - Registration Form */}
        <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-md dark:shadow-xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-neutral-800 dark:text-dark-text mb-2">
              Create Your Account
            </h2>
            <p className="text-neutral-600 dark:text-dark-text">
              Join English Vinglish and start your language learning journey
            </p>
          </div>

          {/* Error Handling */}
          {error && (
            <div className="bg-red-50 border border-red-300 text-red-800 px-4 py-3 rounded-lg flex items-center mb-6">
              <ExclamationCircleIcon className="h-6 w-6 mr-2 text-red-500" />
              <p className="text-sm">
                {error.message}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username Input */}
            <div>
              <label 
                htmlFor="username" 
                className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2"
              >
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserIcon className="h-5 w-5 text-neutral-400" />
                </div>
                <input
                  id="username"
                  type="text"
                  required
                  minLength="3"
                  maxLength="20"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Choose a unique username"
                  className="pl-10 block w-full px-4 py-3 border border-neutral-300 
                    rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                    text-neutral-900 dark:text-dark-text placeholder-neutral-500 dark:placeholder-dark-text"
                />
              </div>
            </div>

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
                  minLength="6"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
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

            {/* Confirm Password Input */}
            <div>
              <label 
                htmlFor="confirm-password" 
                className="block text-sm font-medium text-neutral-700 dark:text-dark-text mb-2"
              >
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LockClosedIcon className="h-5 w-5 text-neutral-400" />
                </div>
                <input
                  id="confirm-password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength="6"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="pl-10 block w-full px-4 py-3 border border-neutral-300 
                    rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                    text-neutral-900 dark:text-dark-text placeholder-neutral-500 dark:placeholder-dark-text"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-3 px-4 
                border border-transparent rounded-lg 
                text-white font-semibold 
                bg-primary-600 hover:bg-primary-700 
                focus:outline-none focus:ring-2 focus:ring-primary-500
                disabled:opacity-50 disabled:cursor-not-allowed
                transition-colors duration-300"
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>

            {/* Social Login Divider */}
            <div className="flex items-center my-4">
              <div className="flex-grow border-t border-neutral-300"></div>
              <span className="mx-4 text-neutral-500 dark:text-dark-text text-sm">or register with</span>
              <div className="flex-grow border-t border-neutral-300"></div>
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => handleSocialLogin(loginWithGoogle)}
                className="flex items-center justify-center py-3 px-4 
                  border border-neutral-300 rounded-lg 
                  text-neutral-700 dark:text-dark-text hover:bg-neutral-100 dark:hover:bg-neutral-700
                  transition-colors duration-300"
              >
                <FaGoogle className="mr-2" /> Google
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin(loginWithLinkedIn)}
                className="flex items-center justify-center py-3 px-4 
                  border border-neutral-300 rounded-lg 
                  text-neutral-700 dark:text-dark-text hover:bg-neutral-100 dark:hover:bg-neutral-700
                  transition-colors duration-300"
              >
                <FaLinkedin className="mr-2" /> LinkedIn
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin(loginWithFacebook)}
                className="flex items-center justify-center py-3 px-4 
                  border border-neutral-300 rounded-lg 
                  text-neutral-700 dark:text-dark-text hover:bg-neutral-100 dark:hover:bg-neutral-700
                  transition-colors duration-300"
              >
                <FaFacebook className="mr-2" /> Facebook
              </button>
            </div>

            {/* Login Link */}
            <div className="text-center mt-6">
              <p className="text-sm text-neutral-600 dark:text-dark-text">
                Already have an account?{' '}
                <Link 
                  to="/login" 
                  className="font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-500"
                >
                  Log in
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;