import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { allPhotosList } from '../App';
import './CameraRollModal.css';

export default function CameraRollModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  // Split all photos into 3 rows for the camera roll
  const len = allPhotosList.length;
  const row1 = allPhotosList.slice(0, Math.ceil(len / 3));
  const row2 = allPhotosList.slice(Math.ceil(len / 3), Math.ceil(len * 2 / 3));
  const row3 = allPhotosList.slice(Math.ceil(len * 2 / 3));

  // Handle case where we might not have enough photos to make the row look good without repetition
  const r1Content = [...row1, ...row1, ...row1, ...row1];
  const r2Content = [...row2, ...row2, ...row2, ...row2];
  const r3Content = [...row3, ...row3, ...row3, ...row3];

  return (
    <AnimatePresence>
      <div className="camera-roll-backdrop">
        <button className="close-btn-roll" onClick={onClose}>
          <X size={32} />
        </button>

        <motion.div 
          className="camera-roll-container"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.5 }}
        >
          {/* Row 1 -> scrolls left */}
          <div className="roll-row">
            <div className="roll-track track-left">
               {r1Content.map((src, i) => (
                 <img key={`r1-${i}`} src={src} className="roll-img" alt="Memory" />
               ))}
            </div>
          </div>

          {/* Row 2 -> scrolls right */}
          <div className="roll-row">
            <div className="roll-track track-right">
               {r2Content.map((src, i) => (
                 <img key={`r2-${i}`} src={src} className="roll-img" alt="Memory" />
               ))}
            </div>
          </div>

          {/* Row 3 -> scrolls left fast */}
          <div className="roll-row">
            <div className="roll-track track-left-fast">
               {r3Content.map((src, i) => (
                 <img key={`r3-${i}`} src={src} className="roll-img" alt="Memory" />
               ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
