import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import MemoryRow from './components/MemoryRow';
import QuestionGeneratorModal from './components/QuestionGeneratorModal';
import ProfileSelection from './components/ProfileSelection';
import SplashAnimation from './components/SplashAnimation';
import StoryViewerModal from './components/StoryViewerModal';
import DatePlannerModal from './components/DatePlannerModal';
import CameraRollModal from './components/CameraRollModal';
import categoriesData from './data/categories.json';
import { Sparkles, CalendarHeart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const photoModules = import.meta.glob('./assets/photos/*.jpeg', { eager: true });
export const allPhotosList = Object.values(photoModules).map(m => m.default);

const captions = ["Love", "You", "Always", "Forever", "Smiles", "Beautiful", "Moments", "Together", "Happiness", "Joy"];

const getCategoryPhotos = (start, end) => {
  return allPhotosList.slice(start, end).map((p, i) => ({
    src: p,
    alt: `Memory ${start + i}`,
    caption: captions[(start + i) % captions.length]
  }));
};

const categoryPhotos = {
  "top-picks": getCategoryPhotos(0, 9),
  "day-we-knew": getCategoryPhotos(9, 18),
  "best-friends": getCategoryPhotos(18, 27),
  "sorry-collection": getCategoryPhotos(27, 36)
};

function App() {
  const [screen, setScreen] = useState('PROFILES'); // PROFILES, SPLASH, HOME
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [isDatePlannerOpen, setIsDatePlannerOpen] = useState(false);
  const [isCameraRollOpen, setIsCameraRollOpen] = useState(false);

  const handleProfileSelect = (profileId) => {
    setScreen('SPLASH');
  };

  const handlePhotoClick = () => {
    setIsStoryOpen(true);
  };

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {screen === 'PROFILES' && (
          <motion.div
            key="profiles"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ProfileSelection onSelect={handleProfileSelect} />
          </motion.div>
        )}

        {screen === 'SPLASH' && (
          <motion.div key="splash">
            <SplashAnimation onComplete={() => setScreen('HOME')} />
          </motion.div>
        )}

        {screen === 'HOME' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar />
            <HeroBanner onPlayClick={() => setIsCameraRollOpen(true)} />
            
            <div className="main-content">
              {categoriesData.map((category) => (
                <MemoryRow 
                  key={category.id} 
                  title={category.title} 
                  photos={categoryPhotos[category.id] || categoryPhotos["top-picks"]} 
                  onPhotoClick={handlePhotoClick}

                />
              ))}
            </div>

            <div className="fab-container">
              <motion.button 
                className="fab"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsDatePlannerOpen(true)}
              >
                <CalendarHeart fill="currentColor" size={20} /> Plan a Date
              </motion.button>
              
              <motion.button 
                className="fab"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsModalOpen(true)}
              >
                <Sparkles fill="currentColor" size={20} /> Let's Talk
              </motion.button>
            </div>

            <QuestionGeneratorModal 
              isOpen={isModalOpen} 
              onClose={() => setIsModalOpen(false)} 
            />

            <StoryViewerModal 
              isOpen={isStoryOpen} 
              onClose={() => setIsStoryOpen(false)} 
            />

            <DatePlannerModal
              isOpen={isDatePlannerOpen}
              onClose={() => setIsDatePlannerOpen(false)}
            />

            <CameraRollModal
              isOpen={isCameraRollOpen}
              onClose={() => setIsCameraRollOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
