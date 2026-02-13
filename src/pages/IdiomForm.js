import React, { useState } from 'react';
import { adminService } from '../services/api';
import { toast } from 'react-toastify';

const IdiomForm = () => {
  const [idiom, setIdiom] = useState({
    phrase: '',
    meaning: '',
    example: '',
    difficulty: 'beginner', // Default difficulty
    category: 'general' // Default category
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setIdiom(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic form validation
    if (!idiom.phrase.trim()) {
      toast.error('Phrase is required');
      return;
    }
    if (!idiom.meaning.trim()) {
      toast.error('Meaning is required');
      return;
    }

    try {
      setIsSubmitting(true);
      
      // Submit idiom to backend
      const response = await adminService.addIdiom(idiom);
      
      // Show success message
      toast.success('Idiom added successfully!');
      
      // Reset form
      setIdiom({
        phrase: '',
        meaning: '',
        example: '',
        difficulty: 'beginner',
        category: 'general'
      });
    } catch (error) {
      // Handle submission errors
      console.error('Failed to add idiom:', error);
      toast.error(error.response?.data?.message || 'Failed to add idiom');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-neutral-800 shadow-md rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-center text-primary-600 dark:text-primary-400">
          Add New Idiom
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label 
              htmlFor="phrase" 
              className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
            >
              Idiom Phrase
            </label>
            <input
              type="text"
              id="phrase"
              name="phrase"
              value={idiom.phrase}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm 
                focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-700 dark:text-neutral-100"
              placeholder="Enter idiom phrase"
            />
          </div>
          
          <div>
            <label 
              htmlFor="meaning" 
              className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
            >
              Meaning
            </label>
            <textarea
              id="meaning"
              name="meaning"
              value={idiom.meaning}
              onChange={handleChange}
              required
              rows={3}
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm 
                focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-700 dark:text-neutral-100"
              placeholder="Explain the meaning of the idiom"
            />
          </div>
          
          <div>
            <label 
              htmlFor="example" 
              className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
            >
              Example Usage
            </label>
            <textarea
              id="example"
              name="example"
              value={idiom.example}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm 
                focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-700 dark:text-neutral-100"
              placeholder="Provide an example sentence"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label 
                htmlFor="difficulty" 
                className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
              >
                Difficulty
              </label>
              <select
                id="difficulty"
                name="difficulty"
                value={idiom.difficulty}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm 
                  focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-700 dark:text-neutral-100"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            
            <div>
              <label 
                htmlFor="category" 
                className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2"
              >
                Category
              </label>
              <select
                id="category"
                name="category"
                value={idiom.category}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-600 rounded-md shadow-sm 
                  focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-700 dark:text-neutral-100"
              >
                <option value="general">General</option>
                <option value="business">Business</option>
                <option value="conversational">Conversational</option>
              </select>
            </div>
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className={`
              w-full py-3 rounded-md text-white font-semibold transition-colors 
              ${isSubmitting 
                ? 'bg-primary-400 cursor-not-allowed' 
                : 'bg-primary-600 hover:bg-primary-700 dark:bg-primary-700 dark:hover:bg-primary-600'
              }
            `}
          >
            {isSubmitting ? 'Adding Idiom...' : 'Add Idiom'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default IdiomForm;