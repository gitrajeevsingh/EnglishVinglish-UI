import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

function IdiomCard({ 
  _id, 
  phrase, 
  meaning, 
  examples, 
  category, 
  difficulty, 
  isPremium 
}) {
  return (
    <div className="bg-white border border-neutral-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-all">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-xl font-semibold text-primary-700">
          {phrase || 'Unknown Phrase'}
        </h3>
        {isPremium && (
          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
            Premium
          </span>
        )}
      </div>
      <p className="text-neutral-600 mb-3">
        <strong>Meaning:</strong> {meaning || 'No meaning available'}
      </p>
      <p className="text-neutral-500 italic mb-4">
        "{examples && examples.length > 0 ? examples[0] : 'No example available'}"
      </p>
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-sm bg-primary-100 text-primary-700 px-2 py-1 rounded">
            {category || 'Uncategorized'}
          </span>
          <span className="text-sm bg-neutral-100 text-neutral-700 px-2 py-1 rounded">
            {difficulty || 'Level Unknown'}
          </span>
        </div>
        <Link 
          to={`/idioms/${_id}`} 
          className="text-primary-600 hover:underline"
        >
          Learn More
        </Link>
      </div>
    </div>
  );
}

IdiomCard.propTypes = {
  _id: PropTypes.string.isRequired,
  phrase: PropTypes.string.isRequired,
  meaning: PropTypes.string.isRequired,
  examples: PropTypes.arrayOf(PropTypes.string),
  category: PropTypes.string,
  difficulty: PropTypes.string,
  isPremium: PropTypes.bool
};

IdiomCard.defaultProps = {
  examples: [],
  category: 'Uncategorized',
  difficulty: 'Unknown',
  isPremium: false
};

export default IdiomCard;