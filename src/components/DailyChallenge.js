import React, { useState, useEffect } from 'react';
import learningService from '../services/learningService';

const DailyChallenge = () => {
  const [challenge, setChallenge] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDailyChallenge = async () => {
      try {
        setLoading(true);
        const dailyChallenge = await learningService.getDailyChallenge();
        setChallenge(dailyChallenge);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch daily challenge');
        setLoading(false);
      }
    };

    fetchDailyChallenge();
  }, []);

  if (loading) return <div className="text-center py-10">Loading daily challenge...</div>;
  if (error) return <div className="text-center text-red-500 py-10">{error}</div>;
  if (!challenge) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-4 text-primary-600 dark:text-primary-400">
            Today's Learning Challenge
          </h2>
          
          <div className="bg-neutral-100 dark:bg-gray-700 p-4 rounded-md">
            <h3 className="text-xl font-semibold mb-2">
              {challenge.type === 'word' ? 'Word' : 'Idiom'}: {challenge.content}
            </h3>
            
            <div className="mt-4">
              <p className="font-medium">Meaning:</p>
              <p className="text-neutral-700 dark:text-neutral-300">
                {challenge.meaning}
              </p>
            </div>
            
            {challenge.example && (
              <div className="mt-4">
                <p className="font-medium">Example:</p>
                <p className="italic text-neutral-600 dark:text-neutral-400">
                  "{challenge.example}"
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 flex justify-between items-center">
            <button 
              className="btn-primary"
              onClick={() => {
                // TODO: Implement challenge completion logic
                alert('Challenge completed!');
              }}
            >
              Complete Challenge
            </button>
            
            {challenge.audioUrl && (
              <button 
                className="text-primary-600 hover:text-primary-800 flex items-center"
                onClick={() => {
                  const audio = new Audio(challenge.audioUrl);
                  audio.play();
                }}
              >
                🔊 Listen to Pronunciation
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyChallenge;