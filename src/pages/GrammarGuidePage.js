import React from 'react';

const GrammarGuidePage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Grammar Guide</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Grammar Rules</h2>
          {/* Add detailed grammar rules content */}
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-4">Common Mistakes</h2>
          {/* Add common grammar mistakes and explanations */}
        </section>
      </div>
    </div>
  );
};

export default GrammarGuidePage;