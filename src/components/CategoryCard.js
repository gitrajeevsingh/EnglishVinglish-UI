import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

function CategoryCard({ category }) {
  // If category is undefined, return null
  if (!category) {
    return null;
  }

  return (
    <div className="bg-white border border-neutral-200 rounded-lg p-6 text-center hover:shadow-lg transition-all">
      <div className="mb-4 flex justify-center">
        {category.icon ? (
          <category.icon className="w-12 h-12 text-primary-600" />
        ) : (
          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-primary-600">?</span>
          </div>
        )}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-neutral-800">
        {category.title || 'Unnamed Category'}
      </h3>
      <p className="text-neutral-600 mb-4 h-20">
        {category.description || 'No description available'}
      </p>
      <Link 
        to={category.link || '#'} 
        className="block w-full py-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
      >
        Explore {category.title || 'Category'}
      </Link>
    </div>
  );
}

CategoryCard.propTypes = {
  category: PropTypes.shape({
    title: PropTypes.string,
    description: PropTypes.string,
    link: PropTypes.string,
    icon: PropTypes.elementType
  })
};

CategoryCard.defaultProps = {
  category: {
    title: 'Unnamed Category',
    description: 'No description available',
    link: '#',
    icon: null
  }
};

export default CategoryCard;