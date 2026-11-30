import { motion } from 'framer-motion';

export default function GiftBox({ isOpening, onClick }) {
  return (
    <div className="gift-stage">
      <motion.button
        type="button"
        className="gift-box-btn"
        onClick={onClick}
        aria-label="Open birthday gift box"
        whileHover={{ scale: 1.06, rotateY: 8, rotateX: -4 }}
        whileTap={{ scale: 0.96 }}
        animate={
          isOpening
            ? { scale: [1, 1.12, 1.05], rotate: [0, -3, 3, 0] }
            : { y: [0, -8, 0] }
        }
        transition={
          isOpening
            ? { duration: 0.6, ease: 'easeOut' }
            : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <span className="gift-glow anim-halo" aria-hidden="true" />

        <motion.div
          className="gift-lid"
          animate={
            isOpening
              ? { y: -44, rotate: -26, x: -12, opacity: 0.95 }
              : { y: 0, rotate: 0, x: 0 }
          }
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="gift-bow" aria-hidden="true">
            <span className="gift-bow-loop left" />
            <span className="gift-bow-loop right" />
          </div>
        </motion.div>

        <div className="gift-base" aria-hidden="true" />
      </motion.button>
    </div>
  );
}
