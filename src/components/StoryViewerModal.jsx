import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import storyData from '../data/story.json';
import { allPhotosList } from '../App';
import './StoryViewerModal.css';

export default function StoryViewerModal({ isOpen, onClose }) {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    if (!isOpen || allPhotosList.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % allPhotosList.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="story-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button className="story-close-btn" onClick={onClose}>
            <X size={32} />
          </button>

          <div className="slideshow-container">
            <AnimatePresence mode="wait">
              {allPhotosList.length > 0 && (
                <motion.img
                  key={currentIdx}
                  src={allPhotosList[currentIdx]}
                  className="slideshow-image"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.5 }}
                />
              )}
            </AnimatePresence>
          </div>

          <motion.div 
            className="story-text-container glassmorphism"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            {storyData.text.split('\n').map((para, i) => (
              <p key={i} className="story-paragraph">{para}</p>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
