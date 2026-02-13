// src/components/ThemeToggle.js
import React, { useState, useEffect } from 'react';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';

const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved theme preference or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    } else {
      setIsDarkMode(prefersDarkMode);
    }
  }, []);

  useEffect(() => {
    // Apply theme to document
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="flex items-center">
      <div 
        onClick={toggleTheme}
        className="flex items-center cursor-pointer"
        aria-label={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {isDarkMode ? (
          <SunIcon className="w-6 h-6 mr-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400" />
        ) : (
          <MoonIcon className="w-6 h-6 mr-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400" />
        )}
        <span className="mr-2 text-xs text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">
          {isDarkMode ? 'Light Mode' : 'Dark Mode'}
        </span>
      </div>
    </div>
  );
};

export default ThemeToggle;