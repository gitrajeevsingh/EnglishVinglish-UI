import React, { useState } from 'react';

const WritingLabPage = () => {
  const [writingType, setWritingType] = useState('email');

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Writing Lab</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Practice Writing</h2>
          <select 
            value={writingType} 
            onChange={(e) => setWritingType(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="email">Email</option>
            <option value="essay">Essay</option>
            <option value="report">Report</option>
          </select>
          {/* Add writing practice interface */}
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-4">AI Feedback</h2>
          {/* Implement AI writing feedback mechanism */}
        </section>
      </div>
    </div>
  );
};

export default WritingLabPage;