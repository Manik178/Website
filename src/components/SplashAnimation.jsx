import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './SplashAnimation.css';

export default function SplashAnimation({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3800); // Wait for animation to finish
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="splash-screen">
      <motion.div
        className="splash-logo"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ 
          scale: [0.5, 1, 1.2, 50],
          opacity: [0, 1, 1, 0]
        }}
        transition={{ 
          duration: 3.5,
          times: [0, 0.2, 0.7, 1],
          ease: "easeInOut"
        }}
      >
        R
      </motion.div>
    </div>
  );
}
