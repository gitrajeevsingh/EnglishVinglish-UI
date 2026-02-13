// src/pages/VocabularyPage.js
import React, { useState, useEffect } from 'react';
import { vocabularyService } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

function VocabularyPage() {
  const [animatedTitle, setAnimatedTitle] = useState('');
  const [words, setWords] = useState([]);
  const [learnedWords, setLearnedWords] = useState([]);
  const [hoveredWord, setHoveredWord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1
  });
  const [selectedWord, setSelectedWord] = useState(null);

  const { user } = useAuth();
  const fullTitle = 'Vocabulary Builder';

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullTitle.length) {
        setAnimatedTitle(fullTitle.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  useEffect(() => {
    fetchVocabularyWords();
  }, [pagination.currentPage]);

  const fetchVocabularyWords = async () => {
    try {
      setLoading(true);
      const response = await vocabularyService.getWords({
        page: pagination.currentPage,
        limit: 8
      });

      setWords(Array.isArray(response.data.words) ? response.data.words : []);
      setPagination({
        currentPage: response.data.currentPage || 1,
        totalPages: response.data.totalPages || 1
      });
    } catch (err) {
      setError('Failed to fetch vocabulary words');
      console.error(err);
      setWords([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleLearnedWord = async (wordId) => {
    try {
      await vocabularyService.markWordLearned(wordId);

      const updatedLearnedWords = learnedWords.includes(wordId)
        ? learnedWords.filter(id => id !== wordId)
        : [...learnedWords, wordId];

      setLearnedWords(updatedLearnedWords);
    } catch (err) {
      console.error('Failed to mark word', err);
    }
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, currentPage: newPage }));
  };

  const playAudio = (word) => {
    // Implement audio playback logic here
  };

  const toggleBookmark = (wordId) => {
    // Implement bookmarking logic here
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
          backgroundImage: `url('/images/vocabulary-hero.png')`,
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
                Master Words, Expand Your <span className="text-yellow-300">Vocabulary</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-xl opacity-90 leading-relaxed">
                Discover new words, learn their meanings, and improve your English communication skills
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  to="/vocabulary/categories"
                  className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold py-3 px-8 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Browse Categories
                </Link>
                <div className="relative max-w-xl">
                  <input
                    type="text"
                    placeholder="Search words..."
                    className="w-full py-4 px-6 rounded-lg text-gray-800 pr-12 shadow-lg focus:ring-2 focus:ring-blue-500 transition duration-300"
                  />
                  <MagnifyingGlassIcon className="w-6 h-6 text-gray-500 absolute right-4 top-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-secondary-50 opacity-50 dot-background"></div>

      <div className="page-container relative z-10 py-16">
        {/* Dashboard Statistics */}
        <div className="dashboard-stats">
          <h2>Dashboard Statistics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Words</h3>
              <p>{words.length}</p>
            </div>
            <div className="stat-card">
              <h3>Words Learned</h3>
              <p>{learnedWords.length}</p>
            </div>
            <div className="stat-card">
              <h3>Words in Review</h3>
              <p>{words.filter(word => !word.learned && word.reviewCount > 0).length}</p>
            </div>
            <div className="stat-card">
              <h3>Daily Goal Progress</h3>
              <p>{Math.round((learnedWords.length / words.length) * 100)}%</p>
            </div>
          </div>
        </div>

        {/* Vocabulary Categories */}
        <div className="categories-section">
          <h2>Vocabulary Categories</h2>
          <div className="categories-grid">
            {[
              {
                name: "Academic Vocabulary",
                total: 120,
                progress: 30,
                description: "Essential words for academic and professional contexts"
              },
              {
                name: "Travel English",
                total: 50,
                progress: 80,
                description: "Practical vocabulary for travelers and international communication"
              },
              {
                name: "IELTS High-Frequency",
                total: 200,
                progress: 15,
                description: "Top words frequently used in IELTS exams"
              }
            ].map((category, index) => (
              <div
                key={index}
                className="category-card"
              >
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <div className="category-stats">
                  <span>Words: {category.total}</span>
                  <div className="progress-bar">
                    <div
                      className="progress"
                      style={{ width: `${category.progress}%` }}
                    ></div>
                  </div>
                  <span>{category.progress}% Complete</span>
                </div>
                <button>Explore</button>
              </div>
            ))}
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="search-filter-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search words..."
              className="w-full py-4 px-6 rounded-lg text-gray-800 pr-12 shadow-lg focus:ring-2 focus:ring-blue-500 transition duration-300"
            />
            <div className="filter-group">
              <select
                className="w-full py-4 px-6 rounded-lg text-gray-800 shadow-lg focus:ring-2 focus:ring-blue-500 transition duration-300"
              >
                <option value="">Difficulty</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <select
                className="w-full py-4 px-6 rounded-lg text-gray-800 shadow-lg focus:ring-2 focus:ring-blue-500 transition duration-300"
              >
                <option value="">Part of Speech</option>
                <option value="noun">Noun</option>
                <option value="verb">Verb</option>
                <option value="adjective">Adjective</option>
              </select>
            </div>
          </div>
        </div>

        {/* Word Display Area */}
        <div className="word-display-section">
          <div className="view-tabs">
            <button className="active">All Words</button>
            <button>Learned</button>
            <button>To Learn</button>
          </div>

          <div className="word-grid">
            {words.map(word => (
              <div
                key={word._id}
                className="word-card"
              >
                <div className="card-header">
                  <h3>{word.word}</h3>
                  <span className="pronunciation">{word.pronunciation}</span>
                  <button>🔊</button>
                </div>
                <div className="card-body">
                  <p>{word.meaning}</p>
                  <div className="card-actions">
                    <button>☆</button>
                    <button>○</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Practice Tools Section */}
        <div className="practice-tools">
          <h2>Enhance Your Learning</h2>
          <div className="tool-buttons">
            <button>🃏 Flashcards</button>
            <button>📝 Quick Quiz</button>
            <button>🗣️ Pronunciation</button>
          </div>
        </div>

        {/* Progress Tracking Section */}
        <section className="progress-tracking-section">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8 text-neutral-800">
              Track Your Vocabulary Progress
            </h2>
            <div className="bg-white shadow-soft rounded-xl p-8 max-w-2xl mx-auto">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-5xl mb-4 text-primary-500">📚</div>
                  <h3 className="text-xl font-semibold text-neutral-700">Total Words</h3>
                  <p className="text-neutral-600">{words.length}</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl mb-4 text-green-500">✓</div>
                  <h3 className="text-xl font-semibold text-neutral-700">Learned Words</h3>
                  <p className="text-neutral-600">{learnedWords.length}</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl mb-4 text-secondary-500">📊</div>
                  <h3 className="text-xl font-semibold text-neutral-700">Progress</h3>
                  <p className="text-neutral-600">
                    {Math.round((learnedWords.length / words.length) * 100)}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Word Detail Modal */}
        <AnimatePresence>
          {selectedWord && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => {
                // Close modal when clicking outside the content
                if (e.target === e.currentTarget) {
                  setSelectedWord(null);
                }
              }}
            >
              <motion.div
                className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
              >
                <button
                  className="absolute top-4 right-4 text-2xl text-gray-500 hover:text-gray-800 transition-colors"
                  onClick={() => setSelectedWord(null)}
                >
                  ×
                </button>

                {selectedWord && (
                  <div className="space-y-4">
                    <div className="text-center">
                      <h2 className="text-3xl font-bold text-blue-600">{selectedWord.word}</h2>
                      <p className="text-gray-500">{selectedWord.pronunciation}</p>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold">Meaning</h3>
                      <p className="text-gray-700">{selectedWord.meaning}</p>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold">Example</h3>
                      <p className="text-gray-700 italic">{selectedWord.example}</p>
                    </div>

                    <div className="flex justify-between space-x-4">
                      <button
                        className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors"
                        onClick={() => playAudio(selectedWord.word)}
                      >
                        🔊 Pronunciation
                      </button>
                      <button
                        className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors"
                        onClick={() => toggleBookmark(selectedWord.id)}
                      >
                        {selectedWord.bookmarked ? 'Unbookmark' : 'Bookmark'}
                      </button>
                    </div>

                    {selectedWord.synonyms && selectedWord.synonyms.length > 0 && (
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold">Synonyms</h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedWord.synonyms.map((synonym, index) => (
                            <span
                              key={index}
                              className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm"
                            >
                              {synonym}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default VocabularyPage;