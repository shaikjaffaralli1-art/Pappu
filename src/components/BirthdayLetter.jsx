import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MailOpen, Sparkles } from 'lucide-react';
import { LETTER_CONTENT } from '../data/birthdayData';
import { launchConfettiBurst, prefersReducedMotion } from '../utils/celebrationCanvas';

export default function BirthdayLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const fullText = LETTER_CONTENT.body;
  const isTypingDone = typedCount >= fullText.length;

  useEffect(() => {
    if (!isOpen) {
      setTypedCount(0);
      return undefined;
    }

    if (prefersReducedMotion()) {
      setTypedCount(fullText.length);
      return undefined;
    }

    if (typedCount >= fullText.length) return undefined;

    const timer = window.setTimeout(() => {
      setTypedCount((prev) => Math.min(prev + 2, fullText.length));
    }, 22);

    return () => window.clearTimeout(timer);
  }, [isOpen, typedCount, fullText]);

  const handleOpenEnvelope = () => {
    setIsOpen(true);
    launchConfettiBurst({ originX: 0.5, originY: 0.55, count: 65 });
  };

  return (
    <section id="letter" className="section-wrapper" aria-label="Special Birthday Letter">
      <div className="section-header">
        <span className="section-eyebrow">
          <Mail size={14} /> {LETTER_CONTENT.eyebrow}
        </span>
        <h2 className="section-title">{LETTER_CONTENT.heading}</h2>
        <p className="section-subtitle">{LETTER_CONTENT.envelopePrompt}</p>
      </div>

      <div className="letter-stage">
        <div className="envelope-card">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.button
                key="envelope-closed"
                type="button"
                className="envelope-closed"
                onClick={handleOpenEnvelope}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -12 }}
                transition={{ duration: 0.35 }}
                aria-label="Open birthday letter envelope"
              >
                <div className="envelope-flap" aria-hidden="true" />
                <span className="wax-seal">{LETTER_CONTENT.sealText}</span>
                <span style={{ fontWeight: 700, color: '#581c87', fontSize: '0.96rem', zIndex: 2 }}>
                  Tap to Unfold Your Letter ✨
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="letter-unfolded"
                initial={{ opacity: 0, y: 24, rotateX: -12 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.6rem',
                    marginBottom: '1rem',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, color: '#9d174d' }}>
                    <MailOpen size={17} /> Opened With Friendship
                  </span>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {!isTypingDone && (
                      <button
                        type="button"
                        className="icon-chip-btn"
                        onClick={() => setTypedCount(fullText.length)}
                      >
                        <Sparkles size={13} /> Reveal Full Letter
                      </button>
                    )}
                    <button
                      type="button"
                      className="icon-chip-btn"
                      onClick={() => setIsOpen(false)}
                    >
                      Fold Envelope
                    </button>
                  </div>
                </div>

                <div className="letter-paper">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                      marginBottom: '0.6rem',
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      color: '#9d174d',
                    }}
                  >
                    Celebrating 1st December 2003 🎀
                  </div>
                  <p className="letter-text">
                    {fullText.slice(0, typedCount)}
                    {!isTypingDone && <span aria-hidden="true">|</span>}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
