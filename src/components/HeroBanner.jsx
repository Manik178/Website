import React from 'react';
import { Play, Info } from 'lucide-react';
import './HeroBanner.css';
import heroBg from '../assets/hero_bg.png';

export default function HeroBanner({ onPlayClick }) {
  return (
    <div className="hero" >
      <div className="hero-content">
        <h1 className="hero-title">I Am So Sorry</h1>
        <p className="hero-description">
          A collection of our most precious moments. Let's look back at where we started, the laughs we've shared, and all the beautiful memories we've made along the way.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-play" onClick={onPlayClick}>
            <Play fill="currentColor" size={24} /> Play Memories
          </button>
          <button className="btn btn-info">
            <Info size={24} /> More Info
          </button>
        </div>
      </div>
      <div className="hero-fade-bottom" />
    </div>
  );
}
