import React, { useState } from 'react';
import { adminService } from '../services/api';

const TestForm = () => {
  const [test, setTest] = useState({
    title: '',
    description: '',
    difficulty: '',
    questions: []
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminService.addTest(test);
      alert('Test added successfully!');
      setTest({ title: '', description: '', difficulty: '', questions: [] });
    } catch (error) {
      console.error('Error adding test:', error);
      alert('Failed to add test');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Test Title"
        value={test.title}
        onChange={(e) => setTest({...test, title: e.target.value})}
        className="w-full p-2 border rounded"
        required
      />
      <select
        value={test.difficulty}
        onChange={(e) => setTest({...test, difficulty: e.target.value})}
        className="w-full p-2 border rounded"
        required
      >
        <option value="">Select Difficulty</option>
        <option value="beginner">Beginner</option>
        <option value="intermediate">Intermediate</option>
        <option value="advanced">Advanced</option>
      </select>
      <textarea
        placeholder="Test Description"
        value={test.description}
        onChange={(e) => setTest({...test, description: e.target.value})}
        className="w-full p-2 border rounded"
      />
      <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
        Add Test
      </button>
    </form>
  );
};

export default TestForm;