import React, { useState } from 'react';

const QuizzesAndGamesPage = () => {
  const [gameType, setGameType] = useState('wordMatch');

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Quizzes & Games</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Learning Games</h2>
          <select 
            value={gameType} 
            onChange={(e) => setGameType(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="wordMatch">Word Match</option>
            <option value="idiomPuzzle">Idiom Puzzle</option>
            <option value="grammarQuiz">Grammar Quiz</option>
          </select>
          {/* Add game interfaces */}
        </section>
        <section>
          <h2 className="text-2xl font-semibold mb-4">Quizzes</h2>
          {/* Implement quiz system */}
        </section>
      </div>
    </div>
  );
};

export default QuizzesAndGamesPage;