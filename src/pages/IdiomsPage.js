import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';
import { idiomsService } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import debounce from 'lodash/debounce';

function IdiomsPage() {
  const [animatedTitle, setAnimatedTitle] = useState('');
  const [idioms, setIdioms] = useState([]);
  const [learnedIdioms, setLearnedIdioms] = useState([]);
  const [rememberedIdioms, setRememberedIdioms] = useState(() => {
    // Initialize remembered idioms from local storage for non-logged-in users
    const storedIdioms = localStorage.getItem('rememberedIdioms');
    return storedIdioms ? JSON.parse(storedIdioms) : [];
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState(''); // Actual search term sent to API
  const [searchInputValue, setSearchInputValue] = useState(''); // Local input value
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [idiomOfTheDay, setIdiomOfTheDay] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const [showPremiumOnly, setShowPremiumOnly] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalIdioms, setTotalIdioms] = useState(0);
  const idiomsPerPage = 10; // Number of idioms to show per page
  const searchInputRef = useRef(null);

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((term) => {
      setSearchTerm(term);
      setCurrentPage(1);
    }, 500),
    []
  );

  // Handle input changes
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchInputValue(value); // Update local input value immediately
    debouncedSearch(value); // Debounce the actual search term update
  };

  // Fetch idioms function
  const fetchIdioms = useCallback(async (page = 1) => {
    try {
      setLoading(true);
      const response = await idiomsService.getIdioms({
        search: searchTerm,
        category: selectedCategory !== 'all' ? selectedCategory : undefined,
        difficulty: selectedDifficulty !== 'all' ? selectedDifficulty : undefined,
        type: activeTab !== 'all' ? activeTab : undefined,
        premiumOnly: showPremiumOnly,
        page: page,
        limit: idiomsPerPage
      });

      if (response && response.data) {
        setIdioms(response.data || []);
        setTotalIdioms(response.total || 0);
        setTotalPages(Math.ceil(response.total / idiomsPerPage) || 1);
      }
    } catch (err) {
      setError('Failed to fetch idioms');
      console.error(err);
      setIdioms([]);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, selectedCategory, selectedDifficulty, activeTab, showPremiumOnly, idiomsPerPage]);

  // Fetch idioms when dependencies change
  useEffect(() => {
    fetchIdioms(currentPage);
  }, [fetchIdioms, currentPage]);

  // Initial load
  useEffect(() => {
    fetchIdioms(1);
    
    // Fetch idiom of the day
    const fetchIdiomOfTheDay = async () => {
      try {
        const dailyResponse = await idiomsService.getIdiomOfTheDay();
        if (dailyResponse && dailyResponse.data) {
          setIdiomOfTheDay(dailyResponse.data);
        }
      } catch (err) {
        console.error('Failed to fetch idiom of the day', err);
      }
    };
    
    fetchIdiomOfTheDay();
  }, []);

  // Clean up debounce on unmount
  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleRememberedIdiom = async (idiomId, event) => {
    // Prevent event propagation to avoid any potential interference
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }

    console.log('Toggling idiom:', idiomId, 'User:', user);

    if (user) {
      // For logged-in users, use existing service
      try {
        await idiomsService.markIdiomLearned(idiomId);
        setLearnedIdioms(prev =>
          prev.includes(idiomId)
            ? prev.filter(id => id !== idiomId)
            : [...prev, idiomId]
        );
      } catch (err) {
        console.error('Failed to mark idiom', err);
      }
    } else {
      // For non-logged-in users, use local storage
      setRememberedIdioms(prev => {
        const newRememberedIdioms = prev.includes(idiomId)
          ? prev.filter(id => id !== idiomId)
          : [...prev, idiomId];
        
        console.log('New remembered idioms:', newRememberedIdioms);
        localStorage.setItem('rememberedIdioms', JSON.stringify(newRememberedIdioms));
        return newRememberedIdioms;
      });
    }
  };

  const generateAISentence = async (idiom) => {
    try {
      const response = await idiomsService.generateAISentence(idiom);
      return response.data.sentence;
    } catch (err) {
      console.error('Failed to generate AI sentence', err);
      return null;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-primary-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 mt-16">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 relative overflow-hidden">
      {/* Hero Banner */}
      <div
        className="relative bg-cover bg-center bg-no-repeat text-white py-20 md:py-32 overflow-hidden"
        style={{
          backgroundImage: `url('/images/idioms-hero.png')`,
          backgroundBlendMode: 'multiply',
          backgroundColor: 'rgba(26, 65, 129, 0.8)' // Blue overlay
        }}
      >
        {/* Optional dark overlay to improve text readability */}
        <div className="absolute inset-0 bg-blue-900/70 z-0"></div>

        {/* Animated floating elements */}
        <div className="absolute top-1/4 left-1/4 w-16 h-16 rounded-full bg-blue-400 opacity-20 animate-float z-10"></div>
        <div className="absolute bottom-1/3 right-1/3 w-24 h-24 rounded-full bg-white opacity-10 animate-float-delay z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid md:grid-cols-2 items-center gap-12">
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Master English <span className="text-yellow-300">Idioms</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-xl opacity-90 leading-relaxed">
                Explore and learn hundreds of English idioms to sound like a native speaker
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  to="/idioms/categories"
                  className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold py-3 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Browse Categories
                </Link>
                <div className="relative max-w-xl">
                  <input
                    type="text"
                    placeholder="Search idioms... (e.g. 'break, leg')"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    ref={searchInputRef}
                    className="w-full py-4 px-6 rounded-lg text-gray-800 pr-12 shadow-lg focus:ring-2 focus:ring-blue-500 transition duration-300"
                  />
                  <MagnifyingGlassIcon className="w-6 h-6 text-gray-500 absolute right-4 top-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="page-container relative z-10 py-16 px-4">
        {/* Tab Navigation */}
        <div className="flex border-b border-neutral-300 dark:border-neutral-700 mb-6">
          <button
            className={`px-4 py-2 font-medium ${activeTab === 'all' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-neutral-600 dark:text-neutral-400'}`}
            onClick={() => setActiveTab('all')}
          >
            All Idioms
          </button>
          <button
            className={`px-4 py-2 font-medium ${activeTab === 'business' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-neutral-600 dark:text-neutral-400'}`}
            onClick={() => setActiveTab('business')}
          >
            Business
          </button>
          <button
            className={`px-4 py-2 font-medium ${activeTab === 'general' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-neutral-600 dark:text-neutral-400'}`}
            onClick={() => setActiveTab('general')}
          >
            General
          </button>
          <button
            className={`px-4 py-2 font-medium ${showQuiz ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-neutral-600 dark:text-neutral-400'}`}
            onClick={() => setShowQuiz(!showQuiz)}
          >
            Quiz
          </button>
        </div>

        {/* Idiom of the Day Section */}
        {idiomOfTheDay && (
          <div className={`mb-8 mt-8 p-6 rounded-xl bg-white shadow-lg border-l-4 border-primary-500`}>
            <h2 className="text-2xl font-bold mb-4 text-primary-600 dark:text-primary-400">🌟 Idiom of the Day</h2>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2 dark:text-white">
                  {idiomOfTheDay.phrase || 'No phrase available'}
                  <button className="ml-2 text-sm bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-2 py-1 rounded">
                    🔊
                  </button>
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 mb-4">
                  {idiomOfTheDay.meaning || 'No meaning available'}
                </p>
                <div className="mb-4">
                  <h4 className="font-semibold dark:text-white">Origin:</h4>
                  <p className="text-neutral-600 dark:text-neutral-400">
                    {idiomOfTheDay.origin || 'Origin unknown'}
                  </p>
                </div>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold dark:text-white">Examples:</h4>
                <ul className="list-disc pl-5 space-y-2 text-neutral-700 dark:text-neutral-300">
                  {idiomOfTheDay.examples && idiomOfTheDay.examples.length > 0 ? (
                    idiomOfTheDay.examples.map((example, idx) => (
                      <li key={idx}>{example}</li>
                    ))
                  ) : (
                    <li>No examples available</li>
                  )}
                </ul>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => toggleRememberedIdiom(idiomOfTheDay._id)}
                    className={`px-4 py-2 rounded ${user ? (learnedIdioms.includes(idiomOfTheDay._id) ? 'bg-green-500' : 'bg-primary-500') : (rememberedIdioms.includes(idiomOfTheDay._id) ? 'bg-green-500' : 'bg-primary-500')} text-white`}
                  >
                    {user ? (learnedIdioms.includes(idiomOfTheDay._id) ? 'Learned ✓' : 'Mark as Learned') : (rememberedIdioms.includes(idiomOfTheDay._id) ? 'Learned ✓' : 'Mark as Learned')}
                  </button>
                  <button
                    onClick={fetchNextIdiomOfTheDay}
                    className="px-4 py-2 rounded bg-primary-500 text-white hover:bg-primary-600 transition"
                  >
                    Next Idiom 🔄
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="col-span-1 md:col-span-2">
            <input
              type="text"
              placeholder="Search idioms... (e.g. 'break, leg')"
              value={searchTerm}
              onChange={handleSearchChange}
              ref={searchInputRef}
              className="w-full p-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <select
              className="p-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="behavior">Behavior</option>
              <option value="business">Business</option>
              <option value="communication">Communication</option>
              <option value="general">General</option>
              <option value="proverb">Proverb</option>
              <option value="slang">Slang</option>
            </select>
            <select
              className="p-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
            >
              <option value="all">All Levels</option>
              <option value="advanced">Advanced</option>
              <option value="beginner">Beginner</option>
              <option value="easy">Easy</option>
              <option value="intermediate">Intermediate</option>
            </select>
          </div>
        </div>

        {/* Idioms List */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {idioms.length > 0 ? (
            <div className="grid grid-cols-[1fr_auto] items-center border-b border-neutral-200 p-4 font-semibold text-primary-700">
              <div>Idiom</div>
              <div>Remembered</div>
            </div>
          ) : null}
          {idioms.length > 0 ? (
            idioms.map((idiom, index) => (
              <div 
                key={idiom._id || index} 
                className="grid grid-cols-[1fr_auto] items-center border-b border-neutral-200 p-4 hover:bg-neutral-50 transition-colors"
              >
                <div>
                  <h3 className="text-lg font-semibold text-primary-700 mb-2">
                    {idiom.phrase}
                  </h3>
                  
                  <div className="text-neutral-600 space-y-2">
                    {idiom.meaning && (
                      <p>
                        <strong>Meaning:</strong> {idiom.meaning}
                      </p>
                    )}
                    
                    {idiom.category && (
                      <p>
                        <strong>Category:</strong> {idiom.category}
                      </p>
                    )}
                    
                    {idiom.origin && (
                      <p>
                        <strong>Origin:</strong> {idiom.origin}
                      </p>
                    )}
                    
                    {idiom.synonyms && idiom.synonyms.length > 0 && (
                      <p>
                        <strong>Synonyms:</strong> {idiom.synonyms.join(', ')}
                      </p>
                    )}
                  </div>
                </div>
                
                {/* Checkbox for remembering idioms */}
                <div className="pl-4">
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      checked={
                        user 
                          ? learnedIdioms.includes(idiom._id)
                          : rememberedIdioms.includes(idiom._id)
                      }
                      onChange={(e) => toggleRememberedIdiom(idiom._id, e)}
                      className="form-checkbox h-5 w-5 text-primary-600 rounded focus:ring-primary-500 cursor-pointer"
                    />
                  </label>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-neutral-500 py-8">
              No idioms found
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {idioms.length > 0 && (
          <div className="flex justify-center mt-8">
            <nav className="flex items-center gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-md border border-neutral-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-neutral-100"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>

              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-10 h-10 rounded-md ${currentPage === pageNum ? 'bg-primary-500 text-white' : 'border border-neutral-300 hover:bg-neutral-100'}`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              {totalPages > 5 && currentPage < totalPages - 2 && (
                <span className="px-2">...</span>
              )}

              {totalPages > 5 && currentPage < totalPages - 2 && (
                <button
                  onClick={() => handlePageChange(totalPages)}
                  className={`w-10 h-10 rounded-md ${currentPage === totalPages ? 'bg-primary-500 text-white' : 'border border-neutral-300 hover:bg-neutral-100'}`}
                >
                  {totalPages}
                </button>
              )}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-md border border-neutral-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-neutral-100"
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            </nav>
          </div>
        )}

        {/* Results Count */}
        <div className="text-center text-neutral-500 mt-4">
          Showing {(currentPage - 1) * idiomsPerPage + 1}-
          {Math.min(currentPage * idiomsPerPage, totalIdioms)} of {totalIdioms} idioms
        </div>

        {/* Progress Tracking Section */}
        <div className="mt-12">
          <div className={`p-8 rounded-xl bg-white shadow-soft`}>
            <h3 className="text-3xl font-bold text-neutral-800 dark:text-white mb-6 text-center">
              Track Your Idiom Mastery
            </h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-5xl mb-4 text-blue-500">📚</div>
                <h4 className="text-xl font-semibold text-neutral-700 dark:text-neutral-300">Total Idioms</h4>
                <p className="text-neutral-600 dark:text-neutral-400">
                  {idioms.length}
                </p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4 text-green-500">✓</div>
                <h4 className="text-xl font-semibold text-neutral-700 dark:text-neutral-300">Learned Idioms</h4>
                <p className="text-neutral-600 dark:text-neutral-400">{user ? learnedIdioms.length : rememberedIdioms.length}</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4 text-secondary-500">📊</div>
                <h4 className="text-xl font-semibold text-neutral-700 dark:text-neutral-300">Progress</h4>
                <p className="text-neutral-600 dark:text-neutral-400">
                  {idioms.length > 0 ? Math.round((user ? learnedIdioms.length : rememberedIdioms.length) / idioms.length * 100) : 0}%
                </p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4 text-yellow-500">🌟</div>
                <h4 className="text-xl font-semibold text-neutral-700 dark:text-neutral-300">Today's Learned</h4>
                <p className="text-neutral-600 dark:text-neutral-400">
                  {idiomOfTheDay && (user ? learnedIdioms.includes(idiomOfTheDay._id) : rememberedIdioms.includes(idiomOfTheDay._id)) ? '1' : '0'}
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Newsletter Signup */}
        <div className={`mt-12 p-8 rounded-xl bg-primary-50 text-center`}>
          <h3 className="text-2xl font-bold text-neutral-800 dark:text-white mb-4">
            Get Weekly Idioms in Your Inbox
          </h3>
          <p className="text-neutral-700 dark:text-neutral-300 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter and receive a new idiom with examples and usage every week.
          </p>
          <div className="flex max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-grow p-3 rounded-l-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button className="px-6 py-3 bg-primary-500 text-white rounded-r-lg hover:bg-primary-600 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IdiomsPage;