import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, RotateCcw, X } from 'lucide-react';
import { BIRTHDAY_PERSON, NAV_ITEMS } from '../data/birthdayData';

export default function Navigation({ activeSection, onNavigate, onReplayIntro }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  return (
    <>
      <nav className="top-nav" aria-label="Primary birthday navigation">
        <button
          type="button"
          className="nav-brand"
          onClick={() => handleSelect('hero')}
          aria-label="Go to top celebration section"
        >
          <span className="nav-brand-badge" aria-hidden="true">
            🎀
          </span>
          <span className="nav-brand-text">{BIRTHDAY_PERSON.nickname}&apos;s Universe</span>
        </button>

        <div className="nav-links">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link-btn ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => handleSelect(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="btn-secondary nav-intro-btn"
            onClick={() => {
              setMobileOpen(false);
              onReplayIntro();
            }}
            title="Replay gift box intro"
          >
            <RotateCcw size={14} />
            <span>Intro</span>
          </button>

          <button
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <div className="mobile-drawer-shell">
              <motion.div
                className="mobile-drawer"
                role="dialog"
                aria-label="Mobile section menu"
                initial={{ opacity: 0, y: -12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                transition={{ duration: 0.2 }}
              >
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`mobile-drawer-btn ${activeSection === item.id ? 'active' : ''}`}
                    onClick={() => handleSelect(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
