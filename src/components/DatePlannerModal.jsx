import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CalendarHeart, Heart } from 'lucide-react';
import './DatePlannerModal.css';

export default function DatePlannerModal({ isOpen, onClose }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [place, setPlace] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const handleHoverNo = () => {
    const newX = Math.random() * 250 - 125;
    const newY = Math.random() * 150 - 75;
    setNoPosition({ x: newX, y: newY });
  };

  const handleYes = () => {
    setIsSuccess(true);
  };

  const handleClose = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="date-modal-backdrop">
          {/* Floating Hearts Animation Background */}
          <div className="floating-hearts">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="heart-icon"
                initial={{ y: '100vh', opacity: 0, scale: 0.5 }}
                animate={{ y: '-20vh', opacity: [0, 1, 0], scale: 1.5 }}
                transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
                style={{ left: `${Math.random() * 80 + 10}%` }}
              >
                <Heart fill="#e11d48" color="#e11d48" size={30} />
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="date-modal-content glassmorphism"
            initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.8, rotate: 2 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {!isSuccess && (
              <button className="close-btn" onClick={handleClose}>
                <X size={24} />
              </button>
            )}

            {isSuccess ? (
              <motion.div 
                className="success-message"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2>Yaayyyy! ❤️</h2>
                <p className="success-text">
                  Hey, your date is booked with me for <strong>{date || 'soon'}</strong> at <strong>{time || 'any time'}</strong>, at <strong>{place || 'our favorite place'}</strong>!
                </p>
                <p className="promise-text">Trust me I'll not be late this time :)</p>
                <button className="submit-btn" onClick={handleClose} style={{marginTop: '30px'}}>Can't Wait!</button>
              </motion.div>
            ) : (
              <>
                <div className="modal-header">
                  <h2><CalendarHeart className="inline-icon" color="#e11d48" /> Plan a Date?</h2>
                  <p>I promise to make it special. ❤️</p>
                </div>

                <div className="form-group">
                  <label>When?</label>
                  <input type="date" value={date} onChange={e => setDate(e.target.value)} />
                </div>
                
                <div className="form-group">
                  <label>What time?</label>
                  <input type="time" value={time} onChange={e => setTime(e.target.value)} />
                </div>

                <div className="form-group">
                  <label>Where should I take you?</label>
                  <input type="text" placeholder="Your favorite place..." value={place} onChange={e => setPlace(e.target.value)} />
                </div>

                <div className="action-buttons">
                  <motion.button 
                    className="yes-btn" 
                    onClick={handleYes}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    Yes! 🥰
                  </motion.button>
                  <motion.button 
                    className="no-btn" 
                    onMouseEnter={handleHoverNo}
                    onClick={handleHoverNo}
                    animate={{ x: noPosition.x, y: noPosition.y }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    No 🙄
                  </motion.button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
