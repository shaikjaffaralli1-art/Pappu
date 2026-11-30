import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import GiftBox from './GiftBox';
import { WELCOME_CONTENT } from '../data/birthdayData';
import { launchConfettiBurst, launchFireworksShow } from '../utils/celebrationCanvas';

export default function WelcomeScreen({ onOpenSurprise, isMuted, onToggleMute }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    launchConfettiBurst({ originX: 0.5, originY: 0.48, count: 110 });
    launchFireworksShow(4);
    window.setTimeout(() => {
      onOpenSurprise();
    }, 820);
  };

  return (
    <motion.section
      className="welcome-screen"
      aria-label="Birthday welcome surprise"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="welcome-card"
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
          <span className="section-eyebrow" style={{ marginBottom: 0 }}>
            <Sparkles size={14} /> {WELCOME_CONTENT.eyebrow}
          </span>
          <button
            type="button"
            className="btn-secondary"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute celebration music' : 'Mute celebration music'}
            style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            <span>{isMuted ? 'Muted' : 'Sound On'}</span>
          </button>
        </div>

        <h1 className="welcome-title">{WELCOME_CONTENT.headline}</h1>
        <p className="welcome-subtext">{WELCOME_CONTENT.subtext}</p>

        <GiftBox isOpening={isOpening} onClick={handleOpen} />

        <button
          type="button"
          className="btn-primary"
          onClick={handleOpen}
          disabled={isOpening}
        >
          {isOpening ? 'UNWRAPPING MAGIC... ✨' : WELCOME_CONTENT.ctaLabel}
        </button>

        <p
          style={{
            marginTop: '1rem',
            marginBottom: 0,
            fontSize: '0.84rem',
            color: 'var(--ink-muted)',
          }}
        >
          {WELCOME_CONTENT.hint}
        </p>
      </motion.div>
    </motion.section>
  );
}
