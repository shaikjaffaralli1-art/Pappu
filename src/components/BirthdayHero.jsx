import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Sparkles } from 'lucide-react';
import BirthdayCake from './BirthdayCake';
import { HERO_CONTENT } from '../data/birthdayData';
import { launchConfettiBurst, launchFireworksShow } from '../utils/celebrationCanvas';

export default function BirthdayHero({ onNavigateGallery }) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishSent, setWishSent] = useState(false);

  const handleMakeWish = () => {
    setCandlesLit(false);
    setWishSent(true);
    launchConfettiBurst({ originX: 0.5, originY: 0.42, count: 120 });
    launchFireworksShow(6);
  };

  const handleToggleCandles = () => {
    if (candlesLit) {
      handleMakeWish();
    } else {
      setCandlesLit(true);
    }
  };

  return (
    <section id="hero" className="hero-section" aria-label="Grand Birthday Celebration">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">
            <Sparkles size={14} /> {HERO_CONTENT.badge}
          </span>

          <p className="hero-headline-top">{HERO_CONTENT.titleLine1}</p>
          <h1 className="hero-headline-name">{HERO_CONTENT.titleLine2}</h1>
          <p className="hero-pappu-line">{HERO_CONTENT.subtitle}</p>
          <div style={{ marginBottom: '1rem' }}>
            <span
              className="section-eyebrow"
              style={{
                background: 'linear-gradient(135deg, rgba(254, 249, 195, 0.95), rgba(252, 231, 243, 0.95))',
                borderColor: 'rgba(234, 179, 8, 0.45)',
                color: '#7e22ce',
                marginBottom: 0,
              }}
            >
              {HERO_CONTENT.dateLabel}
            </span>
          </div>
          <p className="hero-desc">{HERO_CONTENT.description}</p>

          <div className="hero-actions">
            <button type="button" className="btn-primary" onClick={handleMakeWish}>
              {HERO_CONTENT.wishButtonLabel}
            </button>
            <button type="button" className="btn-secondary" onClick={onNavigateGallery}>
              <Camera size={16} />
              <span>Explore Photo Gallery</span>
            </button>
          </div>

          <AnimatePresence>
            {wishSent && (
              <motion.div
                className="wish-toast"
                role="status"
                initial={{ opacity: 0, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                {HERO_CONTENT.wishGrantedText}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <BirthdayCake candlesLit={candlesLit} onToggleCandles={handleToggleCandles} />
      </div>
    </section>
  );
}
