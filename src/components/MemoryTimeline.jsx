import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, HeartHandshake, Smile, Sparkles, Star, Sun, X } from 'lucide-react';
import { TIMELINE_CONTENT } from '../data/birthdayData';
import { TIMELINE_PHOTOS } from '../data/curatedPhotos';

const ICON_MAP = {
  Sparkles,
  Smile,
  Sun,
  HeartHandshake,
  Star,
};

function TimelineMilestoneCard({ milestone, index, onOpenPhoto }) {
  const Icon = ICON_MAP[milestone.iconName] || Sparkles;
  const photo = TIMELINE_PHOTOS[milestone.id];
  const sideClass = index % 2 === 0 ? 'left' : 'right';

  return (
    <motion.div
      className={`timeline-item ${sideClass}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: 0.08 }}
    >
      <div className="timeline-node" aria-hidden="true">
        <Icon size={14} />
      </div>

      <article className="timeline-card">
        <div style={{ marginBottom: '0.55rem' }}>
          <span className="section-eyebrow" style={{ marginBottom: 0 }}>
            {milestone.badge}
          </span>
        </div>

        <h3 style={{ margin: '0 0 0.55rem', fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
          {milestone.title}
        </h3>

        <p style={{ margin: 0, color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
          {milestone.caption}
        </p>

        {photo && (
          <div className="timeline-frame-wrap">
            <div className={`polaroid-card timeline-frame-card frame-${photo.frameType}`}>
              <div
                className="polaroid-photo-frame"
                style={{ aspectRatio: photo.aspectRatio }}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  onClick={() => onOpenPhoto(photo)}
                  style={{ objectPosition: photo.objectPosition || 'center center' }}
                />
                <span className="polaroid-frame-badge">{photo.badge}</span>
              </div>

              <div className="polaroid-caption-row">
                <span className="polaroid-caption-text">{photo.caption}</span>
              </div>
            </div>
          </div>
        )}
      </article>
    </motion.div>
  );
}

export default function MemoryTimeline() {
  const [activePhoto, setActivePhoto] = useState(null);

  useEffect(() => {
    if (!activePhoto) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activePhoto]);

  return (
    <section id="timeline" className="section-wrapper" aria-label="Friendship Memory Timeline">
      <div className="section-header">
        <span className="section-eyebrow">
          <Clock size={14} /> {TIMELINE_CONTENT.eyebrow}
        </span>
        <h2 className="section-title">{TIMELINE_CONTENT.heading}</h2>
        <p className="section-subtitle">{TIMELINE_CONTENT.subtitle}</p>
      </div>

      <div className="timeline-track">
        {TIMELINE_CONTENT.milestones.map((milestone, index) => (
          <TimelineMilestoneCard
            key={milestone.id}
            milestone={milestone}
            index={index}
            onOpenPhoto={setActivePhoto}
          />
        ))}
      </div>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Timeline photo viewer"
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="icon-chip-btn"
                onClick={() => setActivePhoto(null)}
                aria-label="Close timeline photo viewer"
                style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', zIndex: 2 }}
              >
                <X size={16} />
              </button>
              <img src={activePhoto.src} alt={activePhoto.caption} />
              <p className="lightbox-caption">{activePhoto.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
