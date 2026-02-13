import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { idiomsService } from '../services/api';
import Loader from '../components/Loader';
import { SpeakerWaveIcon, StarIcon } from '@heroicons/react/24/outline';

function IdiomDetailPage() {
  const { idiomId } = useParams();
  const [idiom, setIdiom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLearned, setIsLearned] = useState(false);

  useEffect(() => {
    const fetchIdiomDetails = async () => {
      try {
        const response = await idiomsService.getIdiomById(idiomId);
        console.log('Fetched Idiom Details:', response.data);
        setIdiom(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Detailed Error:', err);
        setError(err.response?.data?.message || 'Failed to fetch idiom details');
        setLoading(false);
      }
    };

    fetchIdiomDetails();
  }, [idiomId]);

  const handleTextToSpeech = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(idiom.phrase);
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech not supported in this browser');
    }
  };

  const toggleLearnedStatus = () => {
    setIsLearned(!isLearned);
    // TODO: Implement API call to update learned status
  };

  if (loading) return <Loader />;
  if (error) return <div className="text-red-500 text-center">{error}</div>;
  if (!idiom) return <div className="text-center">No idiom found</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-8">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-3xl font-bold text-primary-700">{idiom.phrase}</h1>
            <button 
              onClick={handleTextToSpeech}
              className="text-neutral-500 hover:text-primary-500 transition"
            >
              <SpeakerWaveIcon className="w-6 h-6" />
            </button>
          </div>
          {idiom.isPremium && (
            <span className="text-sm bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
              Premium
            </span>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">Meaning</h2>
            <p className="text-neutral-700">{idiom.meaning}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-2">Details</h2>
            <div className="space-y-2">
              <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded">
                {idiom.category}
              </span>
              <span className="ml-2 bg-neutral-100 text-neutral-700 px-2 py-1 rounded">
                {idiom.difficulty} Level
              </span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Examples</h2>
          <ul className="list-disc pl-5 space-y-2 text-neutral-700">
            {idiom.examples && idiom.examples.length > 0 ? (
              idiom.examples.map((example, index) => (
                <li key={index}>{example}</li>
              ))
            ) : (
              <li>No examples available</li>
            )}
          </ul>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Origin</h2>
          <p className="text-neutral-700">{idiom.origin || 'Origin unknown'}</p>
        </div>

        {idiom.related && idiom.related.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Related Idioms</h2>
            <div className="flex flex-wrap gap-2">
              {idiom.related.map((relatedIdiom, index) => (
                <Link 
                  key={index} 
                  to={`/idioms/${relatedIdiom._id}`}
                  className="text-sm bg-neutral-100 text-neutral-700 px-2 py-1 rounded hover:bg-neutral-200"
                >
                  {relatedIdiom.phrase}
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between items-center mt-8">
          <Link 
            to="/idioms" 
            className="text-primary-600 hover:underline"
          >
            ← Back to Idioms
          </Link>
          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleLearnedStatus}
              className={`flex items-center px-4 py-2 rounded ${
                isLearned 
                  ? 'bg-green-500 text-white' 
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              <StarIcon className={`w-5 h-5 mr-2 ${isLearned ? 'text-white' : 'text-neutral-500'}`} />
              {isLearned ? 'Learned' : 'Mark as Learned'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IdiomDetailPage;