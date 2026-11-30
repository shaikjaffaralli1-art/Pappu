import { motion } from 'framer-motion';

export default function BirthdayCake({ candlesLit = true, onToggleCandles }) {
  return (
    <div className="cake-stage">
      {/* Floating Pastel Balloons */}
      <div
        aria-hidden="true"
        className="anim-balloon"
        style={{
          position: 'absolute',
          left: '4%',
          top: '8%',
          fontSize: '2.2rem',
          animationDelay: '0.2s',
        }}
      >
        🎈
      </div>
      <div
        aria-hidden="true"
        className="anim-balloon"
        style={{
          position: 'absolute',
          right: '6%',
          top: '14%',
          fontSize: '2rem',
          animationDelay: '1.3s',
        }}
      >
        🎀
      </div>
      <div
        aria-hidden="true"
        className="anim-balloon"
        style={{
          position: 'absolute',
          right: '8%',
          bottom: '10%',
          fontSize: '1.8rem',
          animationDelay: '2.1s',
        }}
      >
        🌸
      </div>

      <motion.div
        className="cake-pedestal-card"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="cake-svg-wrap"
          onClick={onToggleCandles}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onToggleCandles?.();
            }
          }}
          aria-label={candlesLit ? 'Birthday cake with lit candles. Click to make a wish.' : 'Birthday cake. Click to relight candles.'}
          style={{ cursor: 'pointer' }}
        >
          <svg
            viewBox="0 0 260 245"
            width="250"
            height="235"
            style={{ width: '100%', height: 'auto' }}
            role="img"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="plateGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#fde68a" />
                <stop offset="50%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#fbcfe8" />
              </linearGradient>
              <linearGradient id="tierBottom" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fbcfe8" />
                <stop offset="100%" stopColor="#f472b6" />
              </linearGradient>
              <linearGradient id="tierTop" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e9d5ff" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
              <linearGradient id="flameGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fef9c3" />
                <stop offset="55%" stopColor="#facc15" />
                <stop offset="100%" stopColor="#fb923c" />
              </linearGradient>
            </defs>

            {/* Soft Shadow */}
            <ellipse cx="130" cy="222" rx="96" ry="13" fill="rgba(168,85,247,0.16)" />

            {/* Plate */}
            <ellipse cx="130" cy="212" rx="92" ry="14" fill="url(#plateGrad)" stroke="#f9a8d4" strokeWidth="2" />

            {/* Bottom Cake Tier */}
            <rect x="48" y="144" width="164" height="66" rx="18" fill="url(#tierBottom)" />
            {/* Cream Drips */}
            <path
              d="M48 156 Q62 174 76 156 Q90 176 104 156 Q118 176 132 156 Q146 176 160 156 Q174 176 188 156 Q200 170 212 156 L212 146 Q212 140 202 140 L58 140 Q48 140 48 146 Z"
              fill="#fff7fb"
            />

            {/* Top Cake Tier */}
            <rect x="72" y="92" width="116" height="52" rx="16" fill="url(#tierTop)" />
            <path
              d="M72 104 Q84 120 96 104 Q108 122 120 104 Q132 122 144 104 Q156 122 168 104 Q178 118 188 104 L188 94 Q188 88 178 88 L82 88 Q72 88 72 94 Z"
              fill="#ffffff"
            />

            {/* Festive Sprinkles */}
            <circle cx="80" cy="182" r="4" fill="#fef08a" />
            <circle cx="106" cy="176" r="3.5" fill="#ffffff" />
            <circle cx="130" cy="188" r="4" fill="#fed7aa" />
            <circle cx="156" cy="178" r="3.5" fill="#e9d5ff" />
            <circle cx="182" cy="184" r="4" fill="#fef08a" />
            <circle cx="96" cy="126" r="3.5" fill="#fbcfe8" />
            <circle cx="130" cy="130" r="3.5" fill="#fef08a" />
            <circle cx="162" cy="124" r="3.5" fill="#fed7aa" />

            {/* Three Candles */}
            {[98, 130, 162].map((cx, idx) => (
              <g key={cx}>
                <rect
                  x={cx - 5}
                  y="52"
                  width="10"
                  height="38"
                  rx="5"
                  fill={idx === 1 ? '#fde047' : idx === 0 ? '#f472b6' : '#c084fc'}
                />
                <line x1={cx} y1="46" x2={cx} y2="52" stroke="#5b3e6b" strokeWidth="2" />

                {candlesLit && (
                  <g className="anim-flame" style={{ animationDelay: `${idx * 0.25}s` }}>
                    <ellipse cx={cx} cy="34" rx="11" ry="15" fill="rgba(250, 204, 21, 0.28)" />
                    <path
                      d={`M${cx} 22 C${cx + 8} 32 ${cx + 7} 44 ${cx} 45 C${cx - 7} 44 ${cx - 8} 32 ${cx} 22 Z`}
                      fill="url(#flameGrad)"
                    />
                    <ellipse cx={cx} cy="38" rx="2.8" ry="4.5" fill="#ffffff" />
                  </g>
                )}
              </g>
            ))}
          </svg>
        </div>

        <p className="cake-caption">
          {candlesLit
            ? 'Tap the cake or click "MAKE A WISH ✨" to celebrate!'
            : 'Wish sent to the stars! Tap the cake to relight candles ✨'}
        </p>
      </motion.div>
    </div>
  );
}
