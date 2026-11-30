import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { FINALE_CONTENT } from '../data/birthdayData';
import { launchConfettiBurst, launchFireworksShow } from '../utils/celebrationCanvas';

const STARS = Array.from({ length: 42 }, (_, idx) => ({
  id: idx,
  left: `${(idx * 23 + 7) % 98}%`,
  top: `${(idx * 37 + 11) % 94}%`,
  size: (idx % 3) + 2,
  delay: `${(idx % 7) * 0.45}s`,
}));

export default function GrandFinale({ onRestartExperience }) {
  const triggerFinaleFireworks = () => {
    launchFireworksShow(6);
    launchConfettiBurst({ originX: 0.5, originY: 0.45, count: 120 });
  };

  return (
    <section id="finale" className="finale-section" aria-label="Magical Grand Finale">
      {/* Dreamy Night Sky Stars */}
      <div className="night-stars-layer" aria-hidden="true">
        {STARS.map((star) => (
          <span
            key={star.id}
            className="night-star anim-twinkle"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      {/* Floating Night Balloons */}
      <div
        aria-hidden="true"
        className="anim-balloon"
        style={{ position: 'absolute', left: '8%', bottom: '18%', fontSize: '2.4rem', zIndex: 2 }}
      >
        🎈
      </div>
      <div
        aria-hidden="true"
        className="anim-balloon"
        style={{
          position: 'absolute',
          right: '9%',
          top: '16%',
          fontSize: '2.3rem',
          animationDelay: '1.4s',
          zIndex: 2,
        }}
      >
        🎆
      </div>

      <motion.div
        className="finale-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        onViewportEnter={() => launchFireworksShow(3)}
        transition={{ duration: 0.7 }}
      >
        <span
          className="section-eyebrow"
          style={{
            background: 'rgba(255,255,255,0.14)',
            color: '#fde68a',
            borderColor: 'rgba(255,255,255,0.24)',
          }}
        >
          <Sparkles size={14} /> {FINALE_CONTENT.eyebrow}
        </span>

        <p className="finale-lead">{FINALE_CONTENT.lead}</p>
        <p className="finale-message">{FINALE_CONTENT.message}</p>
        <h2 className="finale-highlight">{FINALE_CONTENT.highlight}</h2>
        <p className="finale-signoff">{FINALE_CONTENT.signoff}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.9rem' }}>
          <button type="button" className="btn-primary" onClick={onRestartExperience}>
            <RotateCcw size={16} />
            <span>{FINALE_CONTENT.replayLabel}</span>
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={triggerFinaleFireworks}
            style={{
              background: 'rgba(255,255,255,0.14)',
              color: '#ffffff',
              borderColor: 'rgba(255,255,255,0.34)',
            }}
          >
            Launch More Fireworks 🎆
          </button>
        </div>
      </motion.div>
    </section>
  );
}
