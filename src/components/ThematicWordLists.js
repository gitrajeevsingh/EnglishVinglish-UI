import React, { useState, useEffect } from 'react';
import learningService from '../services/learningService';

const themes = [
  { 
    name: 'Travel', 
    icon: '✈️', 
    description: 'Words and phrases for travelers and tourists' 
  },
  { 
    name: 'Business', 
    icon: '💼', 
    description: 'Professional and corporate language' 
  },
  { 
    name: 'Technology', 
    icon: '💻', 
    description: 'Tech and digital world vocabulary' 
  },
  { 
    name: 'Healthcare', 
    icon: '🏥', 
    description: 'Medical and health-related terminology' 
  },
  { 
    name: 'Education', 
    icon: '📚', 
    description: 'Academic and learning-related words' 
  },
  { 
    name: 'Sports', 
    icon: '🏀', 
    description: 'Sports and athletic terminology' 
  }
];

const ThematicWordLists = () => {
  const [selectedTheme, setSelectedTheme] = useState('Travel');
  const [wordList, setWordList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchThematicWords = async () => {
      try {
        setLoading(true);
        const words = await learningService.getThematicWordList(selectedTheme);
        setWordList(words);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch thematic word list');
        setLoading(false);
      }
    };

    fetchThematicWords();
  }, [selectedTheme]);

  const playPronunciation = (audioUrl) => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play();
    }
  };

  const renderWordList = () => {
    if (loading) return <div className="text-center py-10">Loading words...</div>;
    if (error) return <div className="text-center text-red-500 py-10">{error}</div>;
    if (wordList.length === 0) return <div className="text-center py-10">No words found for this theme</div>;

    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {wordList.map((word, index) => (
          <div 
            key={index} 
            className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-bold text-primary-600 dark:text-primary-400">
                {word.word}
              </h3>
              {word.pronunciationUrl && (
                <button 
                  onClick={() => playPronunciation(word.pronunciationUrl)}
                  className="text-neutral-600 hover:text-primary-600"
                >
                  🔊
                </button>
              )}
            </div>
            <p className="text-neutral-700 dark:text-neutral-300 mb-2">
              <strong>Meaning:</strong> {word.meaning}
            </p>
            {word.example && (
              <p className="italic text-neutral-600 dark:text-neutral-400">
                "{word.example}"
              </p>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-primary-600 dark:text-primary-400">
        Thematic Word Lists
      </h1>

      {/* Theme Selector */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {themes.map((theme) => (
          <button
            key={theme.name}
            onClick={() => setSelectedTheme(theme.name)}
            className={`
              flex flex-col items-center p-4 rounded-lg w-40 transition-all
              ${selectedTheme === theme.name 
                ? 'bg-primary-600 text-white' 
                : 'bg-neutral-200 dark:bg-gray-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-300 dark:hover:bg-gray-600'
              }
            `}
          >
            <span className="text-3xl mb-2">{theme.icon}</span>
            <span className="font-medium text-center">{theme.name}</span>
            <span className="text-xs text-center mt-1 opacity-70">
              {theme.description}
            </span>
          </button>
        ))}
      </div>

      {/* Word List */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-6 text-center text-primary-600 dark:text-primary-400">
          {selectedTheme} Vocabulary
        </h2>
        {renderWordList()}
      </div>
    </div>
  );
};

export default ThematicWordLists;