import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './MemoryRow.css';

export default function MemoryRow({ title, photos, onPhotoClick, bgImage }) {
  const rowRef = useRef(null);

  const handleScroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div 
      className={`memory-row ${bgImage ? 'has-bg' : ''}`}
      style={bgImage ? { 
        backgroundImage: `linear-gradient(to right, rgba(20,20,20,0.9) 0%, rgba(20,20,20,0.4) 100%), url(${bgImage})`, 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        padding: '30px', 
        borderRadius: '12px',
        margin: '20px 0'
      } : {}}
    >
      <h2 className="row-title">{title}</h2>
      <div className="row-container">
        <button className="slider-btn left" onClick={() => handleScroll('left')}>
          <ChevronLeft size={40} />
        </button>
        
        <div className="row-posters no-scrollbar" ref={rowRef}>
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              className="row-poster-container"
              whileHover={{ scale: 1.08, zIndex: 10 }}
              transition={{ duration: 0.3 }}
              onClick={onPhotoClick}
            >
              <img
                className="row-poster"
                src={photo.src}
                alt={photo.alt}
              />
              <div className="poster-overlay glassmorphism">
                <p>{photo.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <button className="slider-btn right" onClick={() => handleScroll('right')}>
          <ChevronRight size={40} />
        </button>
      </div>
    </div>
  );
}
