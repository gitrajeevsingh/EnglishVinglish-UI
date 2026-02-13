import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  HomeIcon,
  BookOpenIcon,
  LightBulbIcon,
  AcademicCapIcon,
  SpeakerWaveIcon,
  PuzzlePieceIcon,
  UserCircleIcon,
  ArrowRightStartOnRectangleIcon,
  ChevronDownIcon,
  PencilIcon,
  SparklesIcon,
  TrophyIcon,
  BookmarkIcon,
  CalendarIcon,
  ChatBubbleLeftRightIcon,
  QuestionMarkCircleIcon,
  TrophyIcon as LeaderboardIcon,
  DocumentArrowDownIcon,
  MoonIcon,
  BellIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline';
import { AuthContext } from '../contexts/AuthContext';
import ThemeToggle from './ThemeToggle';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import api from '../services/api';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const user = useSelector((state) => state.auth.user?.user || null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(0);

  useEffect(() => {
    const fetchUnreadNotifications = async () => {
      try {
        if (!user) return;

        console.log('Fetching unread notifications for user:', user);
        console.log('Current API Base URL:', process.env.REACT_APP_API_BASE_URL);

        const response = await api.get('/notifications?unread=true');
        
        console.log('Full notification response:', response);
        
        // Validate response
        if (!response.data || !Array.isArray(response.data)) {
          console.warn('Invalid notifications response', response);
          return;
        }

        setUnreadNotificationsCount(response.data.length);
      } catch (error) {
        console.error('Failed to fetch unread notifications:', error);
        console.error('Error details:', {
          response: error.response,
          request: error.request,
          message: error.message
        });
      }
    };

    fetchUnreadNotifications();
  }, [user]);

  // Debug logging
  useEffect(() => {
    console.log('Navigation User Object:', user);
  }, [user]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const toggleDropdown = (dropdownName) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
  };

  const NavLinks = [
    {
      name: 'Learn Hub',
      path: '/',
      icon: <HomeIcon className="w-5 h-5 mr-2" />
    },
    {
      name: 'Word Bank',
      path: '/vocabulary',
      icon: <BookOpenIcon className="w-5 h-5 mr-2" />
    },
    {
      name: 'Idioms & Phrases',
      path: '/idioms',
      icon: <LightBulbIcon className="w-5 h-5 mr-2" />
    },   
    {
      name: 'AI-Driven',
      path: '/ai-driven',
      icon: <SparklesIcon className="w-5 h-5 mr-2" />,
      subLinks: [
        {
          name: 'Your Coach',
          path: '/ai-coach',
          icon: <SparklesIcon className="w-5 h-5 mr-2" />,
          description: 'AI feedback, writing suggestions, grammar correction'
        },
        {
          name: 'My Streaks',
          path: '/streaks',
          icon: <TrophyIcon className="w-5 h-5 mr-2" />,
          description: 'Daily goals, habit tracking, rewards'
        },
        {
          name: 'Saved Words',
          path: '/saved-words',
          icon: <BookmarkIcon className="w-5 h-5 mr-2" />,
          description: 'Bookmark vocab and idioms for later'
        },
        {
          name: 'Daily Dose',
          path: '/daily-dose',
          icon: <CalendarIcon className="w-5 h-5 mr-2" />,
          description: 'Word of the day, idiom of the day, grammar tip'
        }
      ]
    },
    {
      name: 'Community',
      path: '/community',
      icon: <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2" />,
      subLinks: [
        {
          name: 'Community Forum',
          path: '/community-forum',
          icon: <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2" />,
          description: 'Discuss with other learners'
        },
        {
          name: 'Ask AI',
          path: '/ask-ai',
          icon: <QuestionMarkCircleIcon className="w-5 h-5 mr-2" />,
          description: 'Get answers from AI'
        },
        {
          name: 'Leaderboard',
          path: '/leaderboard',
          icon: <LeaderboardIcon className="w-5 h-5 mr-2" />,
          description: 'Compete with other learners'
        },
        {
          name: 'Resources',
          path: '/resources',
          icon: <DocumentArrowDownIcon className="w-5 h-5 mr-2" />,
          description: 'Download resources'
        }
      ]
    }   
  ];

  const LearningNavLinks = [
    {
      name: 'My Learning',
      path: '/learning',
      icon: <AcademicCapIcon className="w-5 h-5 mr-2" />
    },
    {
      name: 'Grammar Guide',
      path: '/grammar-guide',
      icon: <BookOpenIcon className="w-5 h-5 mr-2" />
    },
    {
      name: 'Conversation Practice',
      path: '/conversation-practice',
      icon: <AcademicCapIcon className="w-5 h-5 mr-2" />
    },
    {
      name: 'Writing Lab',
      path: '/writing-lab',
      icon: <PencilIcon className="w-5 h-5 mr-2" />
    },
    {
      name: 'Pronunciation',
      path: '/pronunciation',
      icon: <SpeakerWaveIcon className="w-5 h-5 mr-2" />
    },
    {
      name: 'Quizzes & Games',
      path: '/quizzes-games',
      icon: <PuzzlePieceIcon className="w-5 h-5 mr-2" />
    }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center"
        >
          <img
            src="/EnglishVinglish.png"
            alt="EnglishVinglish Logo"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
          >
            {isMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className={`
          fixed md:static top-16 left-0 w-full md:w-auto bg-white dark:bg-gray-900 
          md:bg-transparent md:dark:bg-transparent
          ${isMenuOpen ? 'block' : 'hidden'} md:block
        `}>
          <ul className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6 items-start md:items-center">
            {NavLinks.map((link) => (
              <li key={link.path} className="relative">
                {link.subLinks ? (
                  <div className="relative">
                    <button
                      onClick={() => toggleDropdown(link.name.toLowerCase().replace(' ', '-'))}
                      className="flex items-center px-3 py-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-gray-800"
                    >
                      {link.icon}
                      {link.name} <ChevronDownIcon className="w-4 h-4 ml-1" />
                    </button>
                    {openDropdown === link.name.toLowerCase().replace(' ', '-') && (
                      <ul className="absolute left-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-md shadow-lg z-50">
                        {link.subLinks.map((subLink) => (
                          <li key={subLink.path}>
                            <Link
                              to={subLink.path}
                              className="flex items-center px-4 py-2 hover:bg-primary-50 dark:hover:bg-gray-700"
                              onClick={() => toggleDropdown(null)}
                            >
                              <div className="flex items-center">
                                {subLink.icon}
                                <div className="ml-2">
                                  <span className="block font-semibold">{subLink.name}</span>
                                  {subLink.description && (
                                    <span className="block text-xs text-gray-500 dark:text-gray-400">
                                      {subLink.description}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    className="
                      flex items-center px-3 py-2 rounded-md 
                      text-gray-700 dark:text-gray-300 
                      hover:bg-primary-50 dark:hover:bg-gray-800 
                      hover:text-primary-600 dark:hover:text-primary-400
                      transition-colors duration-200
                    "
                  >
                    {link.icon}
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
            <li className="relative">
              <button
                onClick={() => toggleDropdown('learning')}
                className="flex items-center px-3 py-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-gray-800"
              >
                Learning <ChevronDownIcon className="w-4 h-4 ml-1" />
              </button>
              {openDropdown === 'learning' && (
                <ul className="absolute left-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-md shadow-lg z-50">
                  {LearningNavLinks.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="flex items-center px-4 py-2 hover:bg-primary-50 dark:hover:bg-gray-700"
                        onClick={() => toggleDropdown(null)}
                      >
                        <div className="flex items-center">
                          {link.icon}
                          <div className="ml-2">
                            <span className="block font-semibold">{link.name}</span>
                            {link.description && (
                              <span className="block text-xs text-gray-500 dark:text-gray-400">
                                {link.description}
                              </span>
                            )}
                          </div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>
        </div>

        {/* User Actions */}
        <div className="flex items-center space-x-4">
          {/* Notifications Link with Badge */}
          <Link 
            to="/notifications" 
            className="relative flex items-center text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400"
          >
            <BellIcon className="w-6 h-6" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {unreadNotificationsCount}
              </span>
            )}
          </Link>

          {/* User Profile Dropdown */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center text-sm rounded-full focus:outline-none"
              >
                <UserCircleIcon className="w-8 h-8 text-gray-500 mr-2" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {user.username || 'User'}
                </span>
              </button>
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg z-20">
                  <div className="py-1">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <UserCircleIcon className="w-5 h-5 mr-2 inline" />
                      Profile
                    </Link>
                    <Link
                      to="/notifications"
                      className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <BellIcon className="w-5 h-5 mr-2 inline" />
                      Notifications
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300
                        hover:bg-gray-100 dark:hover:bg-gray-700
                      "
                    >
                      <ArrowRightStartOnRectangleIcon className="w-5 h-5 mr-2 inline" />
                      Logout
                    </button>
                    <div className="px-4 py-2 text-sm text-gray-700 dark:text-gray-300 flex items-center justify-between">
                      <div className="flex items-center">
                        <ThemeToggle />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="
                px-4 py-2 rounded-md 
                bg-primary-600 text-white 
                hover:bg-primary-700 
                transition-colors duration-200
              "
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;