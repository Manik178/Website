import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import questionsData from '../data/questions.json';
import './QuestionGeneratorModal.css';

export default function QuestionGeneratorModal({ isOpen, onClose }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);

  const moods = questionsData.map(q => q.mood);

  const handleGenerate = (mood) => {
    setSelectedMood(mood);
    const moodData = questionsData.find(q => q.mood === mood);
    const randomQ = moodData.questions[Math.floor(Math.random() * moodData.questions.length)];
    setCurrentQuestion(randomQ);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-backdrop" onClick={onClose}>
          <motion.div 
            className="modal-content glassmorphism"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={onClose}>
              <X size={24} />
            </button>
            
            <div className="modal-header">
              <h2><Sparkles className="inline-icon" /> Let's Talk</h2>
              <p>Pick a mood for a random question to spark our conversation.</p>
            </div>

            <div className="mood-selector">
              {moods.map(mood => (
                <button 
                  key={mood} 
                  className={`mood-btn ${selectedMood === mood ? 'active' : ''}`}
                  onClick={() => handleGenerate(mood)}
                >
                  {mood}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {currentQuestion && (
                <motion.div 
                  key={currentQuestion}
                  className="question-card"
                  initial={{ rotateY: -90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: 90, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3>{currentQuestion}</h3>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
