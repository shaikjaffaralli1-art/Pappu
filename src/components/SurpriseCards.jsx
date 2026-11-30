import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Gift, PartyPopper, Sparkles } from 'lucide-react';
import { SURPRISE_CARDS_DATA } from '../data/birthdayData';
import { BIRTHDAY_WISHES, FRIENDLY_COMPLIMENTS } from '../data/wishes';
import { launchConfettiBurst, launchFireworksShow } from '../utils/celebrationCanvas';

const CARD_ICONS = {
  compliment: Sparkles,
  wish: PartyPopper,
  gallery: Camera,
  'finale-surprise': Gift,
};

export default function SurpriseCards({ onOpenGallery }) {
  const [complimentIdx, setComplimentIdx] = useState(null);
  const [wishIdx, setWishIdx] = useState(null);
  const [magicTriggered, setMagicTriggered] = useState(false);

  const pickNextIndex = (current, length) => {
    if (length <= 1) return 0;
    let next = Math.floor(Math.random() * length);
    if (next === current) {
      next = (next + 1) % length;
    }
    return next;
  };

  const handleCardClick = (id) => {
    if (id === 'compliment') {
      setComplimentIdx((prev) => pickNextIndex(prev, FRIENDLY_COMPLIMENTS.length));
      launchConfettiBurst({ originX: 0.3, originY: 0.55, count: 45 });
    } else if (id === 'wish') {
      setWishIdx((prev) => pickNextIndex(prev, BIRTHDAY_WISHES.length));
      launchConfettiBurst({ originX: 0.7, originY: 0.55, count: 45 });
    } else if (id === 'gallery') {
      onOpenGallery?.();
    } else if (id === 'finale-surprise') {
      setMagicTriggered(true);
      launchFireworksShow(7);
      launchConfettiBurst({ originX: 0.5, originY: 0.5, count: 115 });
    }
  };

  const getRevealText = (id) => {
    if (id === 'compliment' && complimentIdx !== null) {
      return FRIENDLY_COMPLIMENTS[complimentIdx];
    }
    if (id === 'wish' && wishIdx !== null) {
      return BIRTHDAY_WISHES[wishIdx];
    }
    if (id === 'finale-surprise' && magicTriggered) {
      return 'Boom! A sky full of celebration confetti just for you, Pappu! You deserve every smile today! 🎆🎀';
    }
    return null;
  };

  return (
    <section id="surprises" className="section-wrapper" aria-label="Interactive Surprise Zone">
      <div className="section-header">
        <span className="section-eyebrow">
          <Gift size={14} /> Interactive Surprise Zone
        </span>
        <h2 className="section-title">Four Little Surprises For You</h2>
        <p className="section-subtitle">
          Every card holds a different interactive treat — tap each one to unlock compliments,
          wishes, memories, and birthday magic!
        </p>
      </div>

      <div className="surprises-grid">
        {SURPRISE_CARDS_DATA.map((card, index) => {
          const Icon = CARD_ICONS[card.id] || Sparkles;
          const revealed = getRevealText(card.id);

          return (
            <motion.article
              key={card.id}
              className="surprise-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
            >
              <div>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '14px',
                    display: 'grid',
                    placeItems: 'center',
                    background: 'linear-gradient(135deg, #fce7f3, #f3e8ff)',
                    color: '#9d174d',
                    marginBottom: '0.9rem',
                  }}
                >
                  <Icon size={20} />
                </div>

                <h3 style={{ margin: '0 0 0.4rem', fontFamily: 'var(--font-display)', fontSize: '1.32rem' }}>
                  {card.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.95rem' }}>
                  {card.subtitle}
                </p>
              </div>

              <AnimatePresence mode="wait">
                {revealed && (
                  <motion.div
                    key={revealed}
                    className="surprise-reveal-box"
                    initial={{ opacity: 0, scale: 0.95, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28 }}
                  >
                    {revealed}
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ width: '100%', padding: '0.8rem 1.25rem', fontSize: '0.9rem' }}
                  onClick={() => handleCardClick(card.id)}
                >
                  {card.actionLabel}
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
