import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/solid';

// Create an axios instance with base configuration
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000, // 10 seconds
  headers: {
    'Content-Type': 'application/json'
  }
});

const DictionarySearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [autocompleteSuggestions, setAutocompleteSuggestions] = useState([]);
  const [wordOfTheDay, setWordOfTheDay] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 0,
    totalResults: 0
  });
  const [partOfSpeech, setPartOfSpeech] = useState('');
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const autocompleteRef = useRef(null);
  const inputRef = useRef(null);

  // Close autocomplete when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        autocompleteRef.current && 
        !autocompleteRef.current.contains(event.target) &&
        inputRef.current && 
        !inputRef.current.contains(event.target)
      ) {
        setShowAutocomplete(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Fetch Word of the Day on component mount
  useEffect(() => {
    const fetchWordOfTheDay = async () => {
      try {
        const response = await apiClient.get('/dictionary/word-of-the-day');
        setWordOfTheDay(response.data);
      } catch (err) {
        console.error('Failed to fetch word of the day:', err);
      }
    };

    fetchWordOfTheDay();
  }, []);

  // Autocomplete functionality
  useEffect(() => {
    const fetchAutocompleteSuggestions = async () => {
      if (searchTerm.length < 2) {
        setAutocompleteSuggestions([]);
        return;
      }

      try {
        // console.log('Attempting Autocomplete Request:', {
        //   baseURL: apiClient.defaults.baseURL,
        //   url: '/dictionary/autocomplete',
        //   params: { 
        //     query: searchTerm,
        //     limit: 5 
        //   }
        // });

        const response = await apiClient.get('/dictionary/autocomplete', {
          params: { 
            query: searchTerm,
            limit: 5 
          }
        });

        console.log('Autocomplete Response:', response.data);

        setAutocompleteSuggestions(response.data.suggestions || []);
        setShowAutocomplete(true);
      } catch (err) {
        console.error('Autocomplete error', err);
        
        // Comprehensive error logging and handling
        if (err.response) {
          console.error('Response Error Details:', {
            status: err.response.status,
            data: err.response.data,
            headers: err.response.headers
          });
          setError(`Autocomplete failed: ${err.response.data.message || 'Server error'}`);
        } else if (err.request) {
          console.error('No response received', err.request);
          setError('No response from server. Check your network connection.');
        } else {
          console.error('Error setting up request', err.message);
          setError('An unexpected error occurred. Please try again.');
        }
        
        // Reset autocomplete suggestions
        setAutocompleteSuggestions([]);
        setShowAutocomplete(false);
      }
    };

    // Debounce autocomplete requests
    const timeoutId = setTimeout(fetchAutocompleteSuggestions, 300);
    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  // Handle search functionality
  const handleSearch = async (page = 1) => {
    // Reset previous search state
    setLoading(true);
    setError(null);
    setResults([]);

    try {
      const response = await apiClient.get('/dictionary/search', {
        params: {
          query: searchTerm,
          partOfSpeech: partOfSpeech,
          page: page,
          limit: 10
        }
      });

      // Update search results and pagination
      setResults(response.data.results);
      setPagination({
        currentPage: page,
        totalPages: response.data.totalPages,
        totalResults: response.data.totalResults
      });

      // Hide autocomplete after search
      setShowAutocomplete(false);
    } catch (err) {
      console.error('Search error:', err);
      
      // Detailed error handling
      if (err.response) {
        setError(err.response.data.message || 'Search failed');
      } else if (err.request) {
        setError('No response from server. Check your network connection.');
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle autocomplete suggestion selection
  const handleAutocompleteSuggestion = (suggestion) => {
    setSearchTerm(suggestion);
    setShowAutocomplete(false);
    handleSearch();
  };

  // Render word card (for both search results and word of the day)
  const renderWordCard = (word) => {
    if (!word) return null;

    // Safely extract word details with fallback values
    const wordDetails = {
      word: word.word || 'Unknown Word',
      partOfSpeech: word.partOfSpeech || word[''] || 'n/a',
      definition: word.definition || word.definitions?.[0] || 'No definition available',
      phonetic: word.phonetic || word.phonetics || '',
      synonyms: word.synonyms || [],
      antonyms: word.antonyms || [],
      examples: word.examples || word.example || [],
      etymology: word.etymology || '',
      origin: word.origin || ''
    };

    // Combine all definitions into a single comprehensive description
    const combinedDefinition = wordDetails.definition 
      ? `${wordDetails.partOfSpeech}: ${wordDetails.definition}`
      : 'No definition available';

    return (
      <div key={word._id} className="card-hover p-4 mb-4 bg-white rounded-xl shadow-elegant">
        {/* Word Header */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-2xl font-bold text-primary-500">
              {wordDetails.word}
            </h3>
            {wordDetails.phonetic && (
              <p className="text-secondary-500 italic text-base">
                [{wordDetails.phonetic.replace(/\//g, '')}]
              </p>
            )}
          </div>

          {/* Comprehensive Definition */}
          <div className="bg-primary-50 p-3 rounded-lg">
            <h4 className="text-lg font-semibold text-primary-700 mb-2">
              Definition
            </h4>
            <p className="text-secondary-600 text-base">
              {combinedDefinition}
            </p>
          </div>
        </div>

        {/* Etymology and Origin */}
        {(wordDetails.etymology || wordDetails.origin) && (
          <div className="bg-neutral-50 p-3 rounded-lg mb-4">
            <h4 className="text-lg font-semibold text-secondary-700 mb-2">
              Word Origin
            </h4>
            {wordDetails.etymology && (
              <p className="text-secondary-600 italic mb-2">
                {wordDetails.etymology}
              </p>
            )}
            {wordDetails.origin && (
              <div className="text-secondary-500">
                <span className="font-semibold">Language Origin:</span> {wordDetails.origin}
              </div>
            )}
          </div>
        )}

        {/* Detailed Meanings Section */}
        <div className="mb-4 pb-4 border-b border-neutral-200 last:border-b-0">
          {/* Part of Speech */}
          <div className="flex items-center mb-2">
            <span className="
              px-2 
              py-1 
              bg-accent-50 
              text-accent-700 
              rounded-md 
              text-sm 
              mr-2
            ">
              {wordDetails.partOfSpeech.charAt(0).toUpperCase() + wordDetails.partOfSpeech.slice(1)}
            </span>
          </div>

          {/* Specific Definition */}
          <div className="pl-2 border-l-4 border-accent-500 mb-3">
            <h4 className="text-lg font-semibold text-secondary-600 mb-2">
              Detailed Meaning
            </h4>
            <p className="text-secondary-500 text-base">
              {wordDetails.definition}
            </p>
          </div>

          {/* Examples */}
          {wordDetails.examples && wordDetails.examples.length > 0 && (
            <div className="pl-2 border-l-4 border-neutral-300 mb-3">
              <h4 className="text-base font-semibold text-secondary-600 mb-2">Example</h4>
              <div className="italic text-neutral-600 space-y-2">
                {wordDetails.examples.map((example, idx) => (
                  <p key={idx} className="text-base">
                    {example}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Synonyms and Antonyms */}
        <div className="mt-4 pt-2 border-t border-neutral-200 flex justify-between">
          {wordDetails.synonyms && wordDetails.synonyms.length > 0 && (
            <div className="w-1/2 pr-2">
              <h4 className="font-semibold text-secondary-600 mb-2">Synonyms</h4>
              <div className="flex flex-wrap gap-2">
                {wordDetails.synonyms.slice(0, 5).map((synonym, index) => (
                  <span 
                    key={index} 
                    className="
                      px-2 
                      py-1 
                      bg-neutral-100 
                      text-secondary-500 
                      rounded-full 
                      text-sm
                      hover:bg-accent-50 
                      transition-colors
                      cursor-pointer
                    "
                  >
                    {synonym}
                  </span>
                ))}
                {wordDetails.synonyms.length > 5 && (
                  <span className="text-neutral-500 text-sm">
                    +{wordDetails.synonyms.length - 5} more
                  </span>
                )}
              </div>
            </div>
          )}

          {wordDetails.antonyms && wordDetails.antonyms.length > 0 && (
            <div className="w-1/2 pl-2 border-l border-neutral-200">
              <h4 className="font-semibold text-secondary-600 mb-2">Antonyms</h4>
              <div className="flex flex-wrap gap-2">
                {wordDetails.antonyms.slice(0, 5).map((antonym, index) => (
                  <span 
                    key={index} 
                    className="
                      px-2 
                      py-1 
                      bg-neutral-100 
                      text-secondary-500 
                      rounded-full 
                      text-sm
                      hover:bg-accent-50 
                      transition-colors
                      cursor-pointer
                    "
                  >
                    {antonym}
                  </span>
                ))}
                {wordDetails.antonyms.length > 5 && (
                  <span className="text-neutral-500 text-sm">
                    +{wordDetails.antonyms.length - 5} more
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-elegant p-6">
        {/* Word of the Day */}
        {wordOfTheDay && (
          <div className="mb-6 p-4 bg-primary-50 rounded-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-primary-700">Word of the Day</h2>
              <span className="text-secondary-500 italic text-sm">
                {new Date().toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </span>
            </div>

            <div className="card-hover p-6 bg-white rounded-xl shadow-elegant relative">
              {/* Navigation Buttons */}
              <div className="absolute top-4 right-4 flex space-x-2">
                <button 
                  className="
                    text-secondary-500 
                    hover:text-primary-500 
                    transition-colors 
                    p-2 
                    rounded-full 
                    hover:bg-neutral-100
                  "
                  aria-label="Previous Word"
                >
                  ◀
                </button>
                <button 
                  className="
                    text-secondary-500 
                    hover:text-primary-500 
                    transition-colors 
                    p-2 
                    rounded-full 
                    hover:bg-neutral-100
                  "
                  aria-label="Next Word"
                >
                  ▶
                </button>
              </div>

              {/* Word Header */}
              <div className="mb-4">
                <h3 className="text-4xl font-bold text-primary-500 mb-2">
                  {wordOfTheDay.word}
                </h3>
                {wordOfTheDay.phonetic && (
                  <p className="text-secondary-500 italic text-xl">
                    {wordOfTheDay.phonetic.replace(/\//g, '')}
                  </p>
                )}
              </div>

              {/* Part of Speech */}
              {wordOfTheDay.meanings && wordOfTheDay.meanings.map((meaning, index) => (
                <div key={index} className="mb-4">
                  <div className="flex items-center mb-2">
                    <span className="
                      px-2 
                      py-1 
                      bg-accent-50 
                      text-accent-700 
                      rounded-md 
                      text-sm 
                      mr-2
                    ">
                      {meaning.partOfSpeech.charAt(0).toUpperCase() + meaning.partOfSpeech.slice(1)}
                    </span>
                  </div>

                  {/* What It Means Section */}
                  <div className="pl-2 border-l-4 border-accent-500 mb-4">
                    <h4 className="text-lg font-semibold text-secondary-600 mb-2">What It Means</h4>
                    <p className="text-secondary-500 text-base">
                      {meaning.definition}
                    </p>
                  </div>

                  {/* Examples */}
                  {meaning.example && (
                    <div className="pl-2 border-l-4 border-neutral-300">
                      <h4 className="text-base font-semibold text-secondary-600 mb-2">Examples</h4>
                      <div className="italic text-neutral-600 space-y-2">
                        {meaning.example.split('//').map((example, idx) => (
                          example.trim() && (
                            <p key={idx} className="text-base">
                              {example.trim()}
                            </p>
                          )
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Synonyms */}
              {wordOfTheDay.synonyms && wordOfTheDay.synonyms.length > 0 && (
                <div className="mt-4 pt-4 border-t border-neutral-200">
                  <h4 className="font-semibold text-secondary-600 mb-2">Synonyms</h4>
                  <div className="flex flex-wrap gap-2">
                    {wordOfTheDay.synonyms.map((synonym, index) => (
                      <span 
                        key={index} 
                        className="
                          px-3 
                          py-1 
                          bg-neutral-100 
                          text-secondary-500 
                          rounded-full 
                          text-sm
                          hover:bg-accent-50 
                          transition-colors
                          cursor-pointer
                        "
                      >
                        {synonym}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Search Input Container */}
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon 
              className="h-5 w-5 text-secondary-500 opacity-50" 
            />
          </div>
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            onFocus={() => {
              if (autocompleteSuggestions.length > 0) {
                setShowAutocomplete(true);
              }
            }}
            placeholder="Search for a word..."
            className="
              w-full 
              pl-10 
              pr-10 
              py-3 
              text-secondary-500 
              border-2 
              border-primary-100 
              rounded-lg 
              focus:outline-none 
              focus:ring-2 
              focus:ring-accent-500 
              transition-elegant
            "
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="
                absolute 
                inset-y-0 
                right-0 
                pr-3 
                flex 
                items-center 
                text-secondary-500 
                hover:text-accent-500 
                transition-elegant
              "
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          )}

          {/* Autocomplete Suggestions */}
          {showAutocomplete && autocompleteSuggestions.length > 0 && (
            <div 
              ref={autocompleteRef}
              className="
                absolute 
                z-10 
                w-full 
                max-w-2xl 
                bg-white 
                border 
                border-primary-100 
                rounded-lg 
                shadow-elegant 
                mt-1
              "
            >
              {autocompleteSuggestions.map((suggestion, index) => (
                <div
                  key={index}
                  onClick={() => handleAutocompleteSuggestion(suggestion)}
                  className="
                    px-4 
                    py-2 
                    cursor-pointer 
                    text-secondary-500 
                    hover:bg-neutral-50 
                    hover:text-accent-500 
                    transition-elegant
                  "
                >
                  {suggestion}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Search Results */}
        {loading ? (
          <div className="flex justify-center items-center min-h-[200px]">
            <div className="animate-pulse flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-primary-100 rounded-full"></div>
              <div className="h-4 bg-neutral-200 rounded w-48"></div>
              <div className="h-3 bg-neutral-200 rounded w-64"></div>
            </div>
          </div>
        ) : results.length > 0 ? (
          <div className="space-y-4">
            {/* Search Summary */}
            <div className="bg-primary-50 p-4 rounded-lg flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold text-primary-700">
                  Search Results
                </h3>
                <p className="text-secondary-500">
                  Found {pagination.totalResults} 
                  {pagination.totalResults === 1 ? ' result' : ' results'}
                </p>
              </div>
              {pagination.totalPages > 1 && (
                <div className="flex items-center space-x-2">
                  <span className="text-neutral-600">
                    Page {pagination.currentPage} of {pagination.totalPages}
                  </span>
                </div>
              )}
            </div>

            {/* Word Results */}
            <div className="space-y-4">
              {results.map(renderWordCard)}
            </div>
            
            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex justify-center items-center space-x-4 mt-6">
                <button
                  onClick={() => handleSearch(pagination.currentPage - 1)}
                  disabled={pagination.currentPage === 1}
                  className="
                    px-4 
                    py-2 
                    rounded-full 
                    bg-neutral-200 
                    text-secondary-600
                    hover:bg-primary-100
                    disabled:opacity-50 
                    disabled:cursor-not-allowed
                    transition-all
                  "
                >
                  Previous
                </button>

                <div className="flex space-x-2">
                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(pageNum => (
                    <button
                      key={pageNum}
                      onClick={() => handleSearch(pageNum)}
                      className={`
                        w-10 
                        h-10 
                        rounded-full 
                        ${pageNum === pagination.currentPage 
                          ? 'bg-primary-600 text-white' 
                          : 'bg-neutral-200 text-secondary-600 hover:bg-primary-100'}
                        transition-all
                      `}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => handleSearch(pagination.currentPage + 1)}
                  disabled={pagination.currentPage === pagination.totalPages}
                  className="
                    px-4 
                    py-2 
                    rounded-full 
                    bg-neutral-200 
                    text-secondary-600
                    hover:bg-primary-100
                    disabled:opacity-50 
                    disabled:cursor-not-allowed
                    transition-all
                  "
                >
                  Next
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[200px] text-center">
            <div className="bg-neutral-100 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-secondary-600 mb-2">
                No Results Found
              </h3>
              <p className="text-neutral-500 mb-4">
                Try a different search term or check your spelling.
              </p>
              <div className="flex justify-center space-x-2">
                <button
                  onClick={() => {
                    setSearchTerm('');
                    inputRef.current.focus();
                  }}
                  className="
                    px-4 
                    py-2 
                    bg-accent-500 
                    text-white 
                    rounded-full 
                    hover:bg-accent-600 
                    transition-colors
                  "
                >
                  Clear Search
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* Error Handling */}
        {error && (
          <div 
            className="
              mt-4 
              p-3 
              bg-red-50 
              border 
              border-red-200 
              text-red-700 
              rounded-lg 
              text-center
            "
          >
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default DictionarySearch;