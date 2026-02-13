// src/pages/BusinessEnglishPage.js
import React, { useState, useEffect } from 'react';
import { businessEnglishService } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

function BusinessEnglishPage() {
  const [animatedTitle, setAnimatedTitle] = useState('');
  const [topics, setTopics] = useState([]);
  const [learnedTopics, setLearnedTopics] = useState([]);
  const [hoveredTopic, setHoveredTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1
  });

  const { user } = useAuth();
  const fullTitle = 'Business English Mastery';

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
    fetchBusinessTopics();
  }, [pagination.currentPage]);

  const fetchBusinessTopics = async () => {
    try {
      setLoading(true);
      const response = await businessEnglishService.getTopics({
        page: pagination.currentPage,
        limit: 8
      });

      setTopics(response.data.topics);
      setPagination({
        currentPage: response.data.currentPage,
        totalPages: response.data.totalPages
      });
    } catch (err) {
      setError('Failed to fetch business English topics');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleLearnedTopic = async (topicId) => {
    try {
      await businessEnglishService.markTopicLearned(topicId);
      
      // Update local state
      const updatedLearnedTopics = learnedTopics.includes(topicId)
        ? learnedTopics.filter(id => id !== topicId)
        : [...learnedTopics, topicId];
      
      setLearnedTopics(updatedLearnedTopics);
    } catch (err) {
      console.error('Failed to mark topic', err);
    }
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, currentPage: newPage }));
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
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-secondary-50 opacity-50 dot-background"></div>
      
      <div className="page-container relative z-10 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-display font-bold mb-4 text-gradient">
            {animatedTitle}
            <span className="animate-pulse">|</span>
          </h1>
          <p className="text-xl text-neutral-700 max-w-2xl mx-auto">
            Elevate Your Professional Communication Skills
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {topics.map((topic, index) => (
            <div 
              key={topic._id}
              className={`
                card card-hover 
                flex flex-col 
                p-6 
                text-center 
                transform 
                transition-all 
                duration-300 
                ${hoveredTopic === index 
                  ? 'scale-105 shadow-glow' 
                  : ''}
              `}
              onMouseEnter={() => setHoveredTopic(index)}
              onMouseLeave={() => setHoveredTopic(null)}
            >
              <div className="text-6xl mb-4 text-primary-500 floating-element">
                {topic.icon || '💼'}
              </div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-3">
                {topic.title}
              </h2>
              <p className="text-neutral-600 mb-4 flex-grow">
                {topic.description}
              </p>
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-neutral-700 mb-2">
                  Key Skills:
                </h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {topic.skills.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex} 
                      className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => toggleLearnedTopic(topic._id)}
                className={`
                  btn-primary 
                  w-full 
                  mt-auto 
                  ${learnedTopics.includes(topic._id) 
                    ? 'bg-green-500 hover:bg-green-600' 
                    : ''}
                `}
              >
                {learnedTopics.includes(topic._id) 
                  ? 'Learned ✓' 
                  : 'Start Learning'}
              </button>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-12 space-x-4">
          <button
            onClick={() => handlePageChange(pagination.currentPage - 1)}
            disabled={pagination.currentPage === 1}
            className="btn-secondary px-6 py-2 disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-neutral-700 self-center">
            Page {pagination.currentPage} of {pagination.totalPages}
          </span>
          <button
            onClick={() => handlePageChange(pagination.currentPage + 1)}
            disabled={pagination.currentPage === pagination.totalPages}
            className="btn-secondary px-6 py-2 disabled:opacity-50"
          >
            Next
          </button>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold text-neutral-800 mb-6">
            Track Your Business English Progress
          </h3>
          <div className="bg-white shadow-soft rounded-xl p-8 max-w-2xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-5xl mb-4 text-primary-500">📚</div>
                <h4 className="text-xl font-semibold text-neutral-700">Total Topics</h4>
                <p className="text-neutral-600">{topics.length}</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4 text-green-500">✓</div>
                <h4 className="text-xl font-semibold text-neutral-700">Learned Topics</h4>
                <p className="text-neutral-600">{learnedTopics.length}</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4 text-secondary-500">📊</div>
                <h4 className="text-xl font-semibold text-neutral-700">Progress</h4>
                <p className="text-neutral-600">
                  {Math.round((learnedTopics.length / topics.length) * 100)}%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BusinessEnglishPage;