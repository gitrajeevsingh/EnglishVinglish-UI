// src/components/DarkModeToggle.js
import React, { useState, useEffect } from 'react';
import { MoonIcon, SunIcon } from '@heroicons/react/24/solid';

const DarkModeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check user's system preference initially
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Check localStorage for user's preference
    const savedMode = localStorage.getItem('darkMode');
    
    if (savedMode !== null) {
      // User has explicitly set a preference
      setIsDarkMode(savedMode === 'true');
    } else {
      // Use system preference
      setIsDarkMode(prefersDarkMode);
    }
  }, []);

  useEffect(() => {
    // Apply dark mode class to root element
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <button 
      onClick={toggleDarkMode}
      className="fixed bottom-4 right-4 z-50 p-3 rounded-full 
        bg-neutral-200 dark:bg-neutral-700 
        text-neutral-800 dark:text-neutral-200
        shadow-lg hover:bg-neutral-300 dark:hover:bg-neutral-600
        transition-all duration-300 ease-in-out"
      aria-label={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {isDarkMode ? (
        <SunIcon className="h-6 w-6 animate-rotate-in" />
      ) : (
        <MoonIcon className="h-6 w-6 animate-rotate-in" />
      )}
    </button>
  );
};

export default DarkModeToggle;