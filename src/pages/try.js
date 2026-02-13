import React, { useState } from 'react';
import '../styles/VocabularyPage.css';

const VocabularyPage = () => {
  // Sample word data
  const words = [
    {
      id: 1,
      word: "ephemeral",
      pronunciation: "/ɪˈfem.ɚ.əl/",
      meaning: "lasting for a very short time",
      synonyms: ["transient", "fleeting", "short-lived"],
      antonyms: ["permanent", "eternal"],
      example: "Fashion trends are often ephemeral.",
      difficulty: "Advanced",
      partOfSpeech: "adjective",
      tags: ["academic", "literary"],
      learned: false,
      bookmarked: false
    },
    // More words...
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    difficulty: "",
    partOfSpeech: "",
    tag: ""
  });
  const [viewMode, setViewMode] = useState("grid"); // 'grid' or 'list'
  const [selectedWord, setSelectedWord] = useState(null);
  const [activeTab, setActiveTab] = useState("all"); // 'all', 'learned', 'toLearn'

  const filteredWords = words.filter(word => {
    const matchesSearch = word.word.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = !filters.difficulty || word.difficulty === filters.difficulty;
    const matchesPartOfSpeech = !filters.partOfSpeech || word.partOfSpeech === filters.partOfSpeech;
    const matchesTag = !filters.tag || word.tags.includes(filters.tag);
    
    if (activeTab === "learned") return word.learned && matchesSearch && matchesDifficulty && matchesPartOfSpeech && matchesTag;
    if (activeTab === "toLearn") return !word.learned && matchesSearch && matchesDifficulty && matchesPartOfSpeech && matchesTag;
    
    return matchesSearch && matchesDifficulty && matchesPartOfSpeech && matchesTag;
  });

  const categories = [
    { name: "Academic Vocabulary", total: 120, progress: 30 },
    { name: "Travel English", total: 50, progress: 80 },
    { name: "IELTS High-Frequency", total: 200, progress: 15 }
  ];

  return (
    <div className="vocabulary-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Master Words, Expand Your World</h1>
          <p>Build your vocabulary the smart way with real-life examples and interactive tools.</p>
          <button className="cta-button">Start Learning</button>
        </div>
      </section>

      {/* Dashboard Summary */}
      <section className="dashboard-summary">
        <div className="stats-card">
          <h3>Total Words</h3>
          <p>1,250</p>
        </div>
        <div className="stats-card">
          <h3>Words Learned</h3>
          <p>320</p>
        </div>
        <div className="stats-card">
          <h3>Words in Review</h3>
          <p>85</p>
        </div>
        <div className="stats-card">
          <h3>Daily Goal</h3>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: '65%' }}></div>
            <span>13/20 words</span>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="categories-section">
        <h2>Vocabulary Categories</h2>
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div key={index} className="category-card">
              <h3>{category.name}</h3>
              <p>{category.total} words</p>
              <div className="progress-container">
                <div className="progress-bar" style={{ width: `${category.progress}%` }}></div>
                <span>{category.progress}%</span>
              </div>
              <button className="action-button">
                {category.progress > 0 ? 'Resume' : 'Start'}
              </button>
            </div>
          ))}
        </div>
        <button className="browse-all">Browse All Sets</button>
      </section>

      {/* Search and Filter Bar */}
      <section className="search-filter-section">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search words..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="search-button">🔍</button>
        </div>
        <div className="filter-container">
          <select
            value={filters.difficulty}
            onChange={(e) => setFilters({...filters, difficulty: e.target.value})}
          >
            <option value="">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <select
            value={filters.partOfSpeech}
            onChange={(e) => setFilters({...filters, partOfSpeech: e.target.value})}
          >
            <option value="">All Parts</option>
            <option value="noun">Noun</option>
            <option value="verb">Verb</option>
            <option value="adjective">Adjective</option>
            <option value="adverb">Adverb</option>
          </select>
          <select
            value={filters.tag}
            onChange={(e) => setFilters({...filters, tag: e.target.value})}
          >
            <option value="">All Tags</option>
            <option value="academic">Academic</option>
            <option value="business">Business</option>
            <option value="ielts">IELTS</option>
          </select>
          <div className="view-toggle">
            <button 
              className={viewMode === 'grid' ? 'active' : ''}
              onClick={() => setViewMode('grid')}
            >
              Grid
            </button>
            <button 
              className={viewMode === 'list' ? 'active' : ''}
              onClick={() => setViewMode('list')}
            >
              List
            </button>
          </div>
        </div>
      </section>

      {/* Word Display Area */}
      <section className="word-display-section">
        <div className="tabs">
          <button 
            className={activeTab === 'all' ? 'active' : ''}
            onClick={() => setActiveTab('all')}
          >
            All Words
          </button>
          <button 
            className={activeTab === 'learned' ? 'active' : ''}
            onClick={() => setActiveTab('learned')}
          >
            Learned
          </button>
          <button 
            className={activeTab === 'toLearn' ? 'active' : ''}
            onClick={() => setActiveTab('toLearn')}
          >
            To Learn
          </button>
        </div>

        {viewMode === 'grid' ? (
          <div className="word-grid">
            {filteredWords.map((word) => (
              <WordCard 
                key={word.id} 
                word={word} 
                onSelect={setSelectedWord}
              />
            ))}
          </div>
        ) : (
          <table className="word-table">
            <thead>
              <tr>
                <th>Word</th>
                <th>Pronunciation</th>
                <th>Meaning</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredWords.map((word) => (
                <tr key={word.id}>
                  <td>
                    <strong>{word.word}</strong>
                    <span className="part-of-speech">{word.partOfSpeech}</span>
                    <button className="audio-button" onClick={() => playAudio(word.word)}>🔊</button>
                  </td>
                  <td>{word.pronunciation}</td>
                  <td>{word.meaning}</td>
                  <td>
                    <button className="icon-button" onClick={() => toggleBookmark(word.id)}>
                      {word.bookmarked ? '✅' : '🔖'}
                    </button>
                    <button className="icon-button" onClick={() => toggleLearned(word.id)}>
                      {word.learned ? '✔️' : '📝'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* Practice Tools Section */}
      <section className="practice-tools">
        <h2>Practice Tools</h2>
        <div className="tool-buttons">
          <button className="tool-button">
            <span role="img" aria-label="flashcards">⭐</span> Flashcard Mode
          </button>
          <button className="tool-button">
            <span role="img" aria-label="quiz">🧠</span> Quiz Mode
          </button>
          <button className="tool-button">
            <span role="img" aria-label="revise">⏳</span> Revise Learned Words
          </button>
        </div>
      </section>

      {/* Word Detail Modal */}
      {selectedWord && (
        <div className="word-modal">
          <div className="modal-content">
            <button className="close-button" onClick={() => setSelectedWord(null)}>×</button>
            <h2>{selectedWord.word}</h2>
            <div className="word-header">
              <span className="pronunciation">{selectedWord.pronunciation}</span>
              <span className="difficulty">{selectedWord.difficulty}</span>
              <button className="audio-button" onClick={() => playAudio(selectedWord.word)}>🔊 Play</button>
            </div>
            
            <div className="word-details">
              <div className="detail-section">
                <h3>Definition</h3>
                <p>{selectedWord.meaning}</p>
              </div>
              
              <div className="detail-section">
                <h3>Example</h3>
                <p className="example">{selectedWord.example}</p>
                <button className="audio-button" onClick={() => playAudio(selectedWord.example)}>🔊 Play Example</button>
              </div>
              
              <div className="detail-section">
                <h3>Synonyms</h3>
                <div className="synonyms">
                  {selectedWord.synonyms.map((syn, i) => (
                    <span key={i} className="synonym-tag">{syn}</span>
                  ))}
                </div>
              </div>
              
              <div className="detail-section">
                <h3>Antonyms</h3>
                <div className="antonyms">
                  {selectedWord.antonyms.map((ant, i) => (
                    <span key={i} className="antonym-tag">{ant}</span>
                  ))}
                </div>
              </div>
              
              <div className="detail-section">
                <h3>Word Family</h3>
                <p>Noun: ephemerality, Adverb: ephemerally</p>
              </div>
              
              <div className="detail-section">
                <h3>Origin</h3>
                <p>From Greek "ephēmeros" meaning "lasting a day"</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Word Card Component
const WordCard = ({ word, onSelect }) => {
  return (
    <div className="word-card">
      <div className="card-header">
        <h3>{word.word}</h3>
        <div className="word-meta">
          <span className="pronunciation">{word.pronunciation}</span>
          <span className="part-of-speech">{word.partOfSpeech}</span>
          <span className="difficulty">{word.difficulty}</span>
        </div>
        <button className="audio-button" onClick={() => playAudio(word.word)}>🔊</button>
      </div>
      
      <div className="card-body">
        <p className="meaning">{word.meaning}</p>
        <p className="example">{word.example}</p>
      </div>
      
      <div className="card-footer">
        <button 
          className={`bookmark-button ${word.bookmarked ? 'bookmarked' : ''}`}
          onClick={() => toggleBookmark(word.id)}
        >
          {word.bookmarked ? 'Bookmarked' : 'Bookmark'}
        </button>
        <button 
          className={`learned-button ${word.learned ? 'learned' : ''}`}
          onClick={() => toggleLearned(word.id)}
        >
          {word.learned ? 'Learned' : 'Mark as Learned'}
        </button>
        <button className="details-button" onClick={() => onSelect(word)}>
          More Details
        </button>
      </div>
    </div>
  );
};

// Helper functions (would be implemented elsewhere)
const playAudio = (text) => {
  // Implementation for text-to-speech
  console.log("Playing audio for:", text);
};

const toggleBookmark = (wordId) => {
  // Implementation to toggle bookmark status
  console.log("Toggling bookmark for word:", wordId);
};

const toggleLearned = (wordId) => {
  // Implementation to toggle learned status
  console.log("Toggling learned status for word:", wordId);
};

export default VocabularyPage;