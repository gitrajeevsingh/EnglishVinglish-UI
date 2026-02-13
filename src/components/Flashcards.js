import React, { useState, useEffect } from 'react';
import learningService from '../services/learningService';

const Flashcards = () => {
  const [flashcards, setFlashcards] = useState([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState('general');

  const topics = ['general', 'business', 'travel', 'technology', 'education'];

  useEffect(() => {
    const fetchFlashcards = async () => {
      try {
        setLoading(true);
        const cards = await learningService.getFlashcardsByTopic(selectedTopic);
        setFlashcards(cards);
        setCurrentCardIndex(0);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch flashcards');
        setLoading(false);
      }
    };

    fetchFlashcards();
  }, [selectedTopic]);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNextCard = () => {
    setCurrentCardIndex((prevIndex) => 
      (prevIndex + 1) % flashcards.length
    );
    setIsFlipped(false);
  };

  const handlePreviousCard = () => {
    setCurrentCardIndex((prevIndex) => 
      prevIndex === 0 ? flashcards.length - 1 : prevIndex - 1
    );
    setIsFlipped(false);
  };

  const playPronunciation = (audioUrl) => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play();
    }
  };

  if (loading) return <div className="text-center py-10">Loading flashcards...</div>;
  if (error) return <div className="text-center text-red-500 py-10">{error}</div>;
  if (flashcards.length === 0) return <div className="text-center py-10">No flashcards available</div>;

  const currentCard = flashcards[currentCardIndex];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto">
        {/* Topic Selector */}
        <div className="mb-6 flex justify-center space-x-2">
          {topics.map(topic => (
            <button
              key={topic}
              onClick={() => setSelectedTopic(topic)}
              className={`
                px-4 py-2 rounded-md text-sm font-medium transition-colors
                ${selectedTopic === topic 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-neutral-200 dark:bg-gray-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-300 dark:hover:bg-gray-600'
                }
              `}
            >
              {topic.charAt(0).toUpperCase() + topic.slice(1)}
            </button>
          ))}
        </div>

        {/* Flashcard */}
        <div 
          className={`
            relative w-full h-96 perspective-1000 cursor-pointer
            ${isFlipped ? 'card-flipped' : ''}
          `}
          onClick={handleFlip}
        >
          <div className="card-inner relative w-full h-full transition-transform duration-600">
            {/* Front of Card */}
            <div className={`
              card-front absolute w-full h-full bg-white dark:bg-gray-800 
              shadow-lg rounded-lg p-6 flex flex-col justify-center items-center
              ${!isFlipped ? 'z-10' : 'z-0 opacity-0'}
            `}>
              <h2 className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-4">
                {currentCard.word}
              </h2>
              <p className="text-neutral-700 dark:text-neutral-300 text-center">
                Tap to reveal meaning
              </p>
            </div>

            {/* Back of Card */}
            <div className={`
              card-back absolute w-full h-full bg-white dark:bg-gray-800 
              shadow-lg rounded-lg p-6 flex flex-col justify-center
              ${isFlipped ? 'z-10' : 'z-0 opacity-0'}
            `}>
              <h2 className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-4">
                {currentCard.word}
              </h2>
              <p className="mb-4 text-neutral-700 dark:text-neutral-300">
                <strong>Meaning:</strong> {currentCard.meaning}
              </p>
              {currentCard.example && (
                <p className="italic mb-4 text-neutral-600 dark:text-neutral-400">
                  <strong>Example:</strong> "{currentCard.example}"
                </p>
              )}
              {currentCard.pronunciationUrl && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    playPronunciation(currentCard.pronunciationUrl);
                  }}
                  className="text-primary-600 hover:text-primary-800 flex items-center mb-4"
                >
                  🔊 Listen to Pronunciation
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6">
          <button 
            onClick={handlePreviousCard}
            className="btn-secondary"
          >
            Previous
          </button>
          <div className="text-neutral-600 dark:text-neutral-300">
            Card {currentCardIndex + 1} of {flashcards.length}
          </div>
          <button 
            onClick={handleNextCard}
            className="btn-primary"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Flashcards;