import React, { useState, useEffect } from 'react';
import { Search, Bell } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled glassmorphism' : ''}`}>
      <div className="navbar-left">
        <h1 className="logo">Roshu-flix</h1>
        <ul className="nav-links">
          <li className="active">Home</li>
          <li>Our Story</li>
          <li>Top Picks</li>
          <li>My Apology</li>
        </ul>
      </div>
      <div className="navbar-right">
        <Search className="icon" />
        <Bell className="icon" />
        <div className="profile-avatar">
          <img src="https://ui-avatars.com/api/?name=Us&background=E50914&color=fff" alt="Profile" />
        </div>
      </div>
    </nav>
  );
}
