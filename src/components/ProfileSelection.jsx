import React from 'react';
import { motion } from 'framer-motion';
import picLove from '../assets/photos/photo_1.jpeg';
import picYou from '../assets/photos/photo_2.jpeg';
import picAlways from '../assets/photos/photo_3.jpeg';
import './ProfileSelection.css';

export default function ProfileSelection({ onSelect }) {
  const profiles = [
    { id: 'love', name: 'Love', image: picLove },
    { id: 'you', name: ' You', image: picYou },
    { id: 'always', name: ',always', image: picAlways },
  ];

  return (
    <div className="profile-screen">
      <h1 className="profile-title">Who's watching?</h1>
      <div className="profiles-container">
        {profiles.map(profile => (
          <motion.div 
            key={profile.id}
            className="profile-card"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(profile.id)}
          >
            <div className="profile-avatar-wrapper">
              <img src={profile.image} alt={profile.name} className="profile-avatar-large" />
            </div>
            <p className="profile-name">{profile.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
