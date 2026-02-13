import React, { useState } from 'react';
import { adminService } from '../services/api';

const VocabularyForm = () => {
  const [vocabulary, setVocabulary] = useState({
    word: '',
    definition: '',
    partOfSpeech: '',
    example: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminService.addVocabulary(vocabulary);
      alert('Vocabulary word added successfully!');
      setVocabulary({ word: '', definition: '', partOfSpeech: '', example: '' });
    } catch (error) {
      console.error('Error adding vocabulary:', error);
      alert('Failed to add vocabulary word');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Word"
        value={vocabulary.word}
        onChange={(e) => setVocabulary({...vocabulary, word: e.target.value})}
        className="w-full p-2 border rounded"
        required
      />
      <select
        value={vocabulary.partOfSpeech}
        onChange={(e) => setVocabulary({...vocabulary, partOfSpeech: e.target.value})}
        className="w-full p-2 border rounded"
        required
      >
        <option value="">Select Part of Speech</option>
        <option value="noun">Noun</option>
        <option value="verb">Verb</option>
        <option value="adjective">Adjective</option>
        <option value="adverb">Adverb</option>
        <option value="preposition">Preposition</option>
        <option value="conjunction">Conjunction</option>
        <option value="interjection">Interjection</option>
      </select>
      <textarea
        placeholder="Definition"
        value={vocabulary.definition}
        onChange={(e) => setVocabulary({...vocabulary, definition: e.target.value})}
        className="w-full p-2 border rounded"
        required
      />
      <textarea
        placeholder="Example Usage"
        value={vocabulary.example}
        onChange={(e) => setVocabulary({...vocabulary, example: e.target.value})}
        className="w-full p-2 border rounded"
      />
      <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
        Add Vocabulary Word
      </button>
    </form>
  );
};

export default VocabularyForm;