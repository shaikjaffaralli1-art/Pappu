import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { BIRTHDAY_WISHES } from '../data/wishes';
import { launchConfettiBurst } from '../utils/celebrationCanvas';

function buildShuffledDeck(excludeIndex = -1) {
  const indices = BIRTHDAY_WISHES.map((_, idx) => idx).filter((idx) => idx !== excludeIndex);
  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

export default function WishGenerator() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [deck, setDeck] = useState(() => buildShuffledDeck(0));
  const [wishCount, setWishCount] = useState(1);

  const handleNextWish = () => {
    let nextDeck = [...deck];
    if (nextDeck.length === 0) {
      nextDeck = buildShuffledDeck(currentIdx);
    }
    const nextIndex = nextDeck.shift();
    setCurrentIdx(nextIndex);
    setDeck(nextDeck);
    setWishCount((prev) => prev + 1);
    launchConfettiBurst({ originX: 0.5, originY: 0.58, count: 40 });
  };

  return (
    <section id="wishes" className="section-wrapper" aria-label="Random Birthday Wish Generator">
      <div className="wish-generator-card">
        <span className="section-eyebrow">
          <Sparkles size={14} /> Wish Capsule #{wishCount}
        </span>

        <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
          Endless Birthday Wishes
        </h2>
        <p className="section-subtitle">
          {BIRTHDAY_WISHES.length} unique friendship wishes crafted to brighten your special day!
        </p>

        <div className="wish-display-box" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={currentIdx}
              className="wish-quote"
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              &ldquo;{BIRTHDAY_WISHES[currentIdx]}&rdquo;
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <button type="button" className="btn-primary" onClick={handleNextWish}>
          GIVE ME ANOTHER WISH ✨
        </button>
      </div>
    </section>
  );
}
