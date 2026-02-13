import React, { useState } from 'react';

const ConversationPracticePage = () => {
  const [selectedDialogue, setSelectedDialogue] = useState(null);

  const dialogues = [
    { id: 1, title: 'Restaurant Conversation', scenario: 'Ordering food' },
    { id: 2, title: 'Business Meeting', scenario: 'Professional introduction' },
    // Add more sample dialogues
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Conversation Practice</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Sample Dialogues</h2>
          {dialogues.map(dialogue => (
            <div key={dialogue.id} onClick={() => setSelectedDialogue(dialogue)}>
              {dialogue.title}
            </div>
          ))}
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-4">AI Chat Practice</h2>
          {/* Implement AI chat interface */}
        </section>
      </div>
    </div>
  );
};

export default ConversationPracticePage;