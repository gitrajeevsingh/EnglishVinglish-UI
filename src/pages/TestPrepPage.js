// src/pages/TestPrepPage.js
import React, { useState, useEffect } from 'react';

function TestPrepPage() {
  const [animatedTitle, setAnimatedTitle] = useState('');
  const [exams, setExams] = useState([
    {
      name: 'IELTS',
      fullName: 'International English Language Testing System',
      description: 'Comprehensive test for academic and professional English proficiency',
      sections: ['Listening', 'Reading', 'Writing', 'Speaking'],
      difficulty: 'Advanced',
      category: 'Academic & Professional',
      icon: '🌐'
    },
    {
      name: 'TOEFL',
      fullName: 'Test of English as a Foreign Language',
      description: 'Standardized test measuring English language skills for university admission',
      sections: ['Reading', 'Listening', 'Speaking', 'Writing'],
      difficulty: 'Advanced',
      category: 'Academic',
      icon: '📖'
    },
    {
      name: 'TOEIC',
      fullName: 'Test of English for International Communication',
      description: 'Assessment of English proficiency in a business environment',
      sections: ['Listening', 'Reading', 'Speaking', 'Writing'],
      difficulty: 'Intermediate',
      category: 'Professional',
      icon: '💼'
    },
    {
      name: 'Cambridge English',
      fullName: 'Cambridge English Qualifications',
      description: 'Range of English language exams for different proficiency levels',
      sections: ['Use of English', 'Reading', 'Writing', 'Listening', 'Speaking'],
      difficulty: 'Varies',
      category: 'Academic & Professional',
      icon: '🏆'
    }
  ]);
  const [selectedExams, setSelectedExams] = useState([]);
  const [hoveredExam, setHoveredExam] = useState(null);
  const fullTitle = 'Test Preparation';

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullTitle.length) {
        setAnimatedTitle(fullTitle.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  const toggleExamSelection = (name) => {
    setSelectedExams(prev => 
      prev.includes(name) 
        ? prev.filter(exam => exam !== name)
        : [...prev, name]
    );
  };

  return (
    <div className="min-h-screen bg-neutral-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-secondary-50 opacity-50 dot-background"></div>
      
      <div className="page-container relative z-10 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-display font-bold mb-4 text-gradient">
            {animatedTitle}
            <span className="animate-pulse">|</span>
          </h1>
          <p className="text-xl text-neutral-700 max-w-2xl mx-auto">
            Ace Your English Proficiency Exams with Targeted Preparation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {exams.map((exam, index) => (
            <div 
              key={index}
              className={`
                card card-hover 
                flex flex-col 
                p-6 
                text-center 
                transform 
                transition-all 
                duration-300 
                ${hoveredExam === index 
                  ? 'scale-105 shadow-glow' 
                  : ''}
              `}
              onMouseEnter={() => setHoveredExam(index)}
              onMouseLeave={() => setHoveredExam(null)}
            >
              <div className="text-6xl mb-4 text-primary-500 floating-element">
                {exam.icon}
              </div>
              <h2 className="text-2xl font-bold text-neutral-800 mb-3">
                {exam.name}
              </h2>
              <p className="text-neutral-600 mb-4 flex-grow">
                {exam.description}
              </p>
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-neutral-700 mb-2">
                  Exam Sections:
                </h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {exam.sections.map((section, sectionIndex) => (
                    <span 
                      key={sectionIndex} 
                      className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded"
                    >
                      {section}
                    </span>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => toggleExamSelection(exam.name)}
                className={`
                  btn-primary 
                  w-full 
                  mt-auto 
                  ${selectedExams.includes(exam.name) 
                    ? 'bg-green-500 hover:bg-green-600' 
                    : ''}
                `}
              >
                {selectedExams.includes(exam.name) 
                  ? 'Selected ✓' 
                  : 'Prepare for Exam'}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold text-neutral-800 mb-6">
            Track Your Exam Preparation
          </h3>
          <div className="bg-white shadow-soft rounded-xl p-8 max-w-2xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-5xl mb-4 text-primary-500">📚</div>
                <h4 className="text-xl font-semibold text-neutral-700">Total Exams</h4>
                <p className="text-neutral-600">{exams.length}</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4 text-green-500">✓</div>
                <h4 className="text-xl font-semibold text-neutral-700">Selected Exams</h4>
                <p className="text-neutral-600">{selectedExams.length}</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4 text-secondary-500">📊</div>
                <h4 className="text-xl font-semibold text-neutral-700">Preparation</h4>
                <p className="text-neutral-600">
                  {Math.round((selectedExams.length / exams.length) * 100)}%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TestPrepPage;