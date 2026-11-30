import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AmbientBackdrop from './components/AmbientBackdrop';
import BirthdayHero from './components/BirthdayHero';
import BirthdayLetter from './components/BirthdayLetter';
import GrandFinale from './components/GrandFinale';
import MemoryTimeline from './components/MemoryTimeline';
import MusicPlayer from './components/MusicPlayer';
import Navigation from './components/Navigation';
import PhotoGallery from './components/PhotoGallery';
import SurpriseCards from './components/SurpriseCards';
import WelcomeScreen from './components/WelcomeScreen';
import WishGenerator from './components/WishGenerator';
import { NAV_ITEMS } from './data/birthdayData';
import { launchConfettiBurst } from './utils/celebrationCanvas';

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [surpriseOpened, setSurpriseOpened] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Music starts ONLY after user interaction
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.55);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsReady(true), 420);
    return () => window.clearTimeout(timer);
  }, []);

  // Track active section while scrolling
  useEffect(() => {
    if (!surpriseOpened) return undefined;

    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.25, 0.55] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [surpriseOpened]);

  const scrollToSection = useCallback((id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  }, []);

  const handleOpenSurprise = () => {
    setSurpriseOpened(true);
    if (!isMuted) {
      setIsMusicPlaying(true);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleRestartExperience = () => {
    setSurpriseOpened(false);
    setActiveSection('hero');
    window.scrollTo({ top: 0, behavior: 'auto' });
    launchConfettiBurst({ originX: 0.5, originY: 0.5, count: 60 });
  };

  const handleVolumeChange = (nextVolume) => {
    setVolume(nextVolume);
    if (nextVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <div className="app-shell">
      <AmbientBackdrop />

      {/* Brief graceful loading curtain */}
      <AnimatePresence>
        {!isReady && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 130,
              display: 'grid',
              placeItems: 'center',
              background: 'linear-gradient(155deg, #fff5fb, #f3e8ff)',
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🎀</div>
              <p style={{ margin: 0, fontWeight: 700, color: '#581c87' }}>
                Preparing Pappu&apos;s Universe...
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!surpriseOpened ? (
          <WelcomeScreen
            key="welcome"
            onOpenSurprise={handleOpenSurprise}
            isMuted={isMuted}
            onToggleMute={() => setIsMuted((prev) => !prev)}
          />
        ) : (
          <motion.div
            key="universe"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55 }}
          >
            <Navigation
              activeSection={activeSection}
              onNavigate={scrollToSection}
              onReplayIntro={handleRestartExperience}
            />

            <main>
              <BirthdayHero onNavigateGallery={() => scrollToSection('gallery')} />
              <PhotoGallery />
              <MemoryTimeline />
              <BirthdayLetter />
              <SurpriseCards onOpenGallery={() => scrollToSection('gallery')} />
              <WishGenerator />
              <GrandFinale onRestartExperience={handleRestartExperience} />
            </main>

            <MusicPlayer
              isPlaying={isMusicPlaying}
              isMuted={isMuted}
              volume={volume}
              onTogglePlay={() => setIsMusicPlaying((prev) => !prev)}
              onToggleMute={() => setIsMuted((prev) => !prev)}
              onVolumeChange={handleVolumeChange}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
