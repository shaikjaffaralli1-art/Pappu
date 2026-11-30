import '@testing-library/jest-dom/vitest';

// Mock IntersectionObserver for Framer Motion whileInView and active-section tracking
class MockIntersectionObserver {
  constructor(callback) {
    this.callback = callback;
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.IntersectionObserver = MockIntersectionObserver;

// Mock matchMedia
window.matchMedia =
  window.matchMedia ||
  function matchMedia(query) {
    return {
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener() {},
      removeListener() {},
      addEventListener() {},
      removeEventListener() {},
      dispatchEvent() {},
    };
  };

window.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};

// Mock HTMLCanvasElement.getContext for confetti engine in jsdom
HTMLCanvasElement.prototype.getContext = () => ({
  scale: () => {},
  clearRect: () => {},
  beginPath: () => {},
  arc: () => {},
  fill: () => {},
  save: () => {},
  restore: () => {},
  translate: () => {},
  rotate: () => {},
  lineTo: () => {},
  closePath: () => {},
  fillRect: () => {},
});

// Mock Web Audio API for MusicPlayer fallback
window.AudioContext = class {
  constructor() {
    this.currentTime = 0;
    this.state = 'running';
    this.destination = {};
  }
  resume() {
    return Promise.resolve();
  }
  createOscillator() {
    return {
      type: 'sine',
      frequency: { setValueAtTime() {} },
      connect() {},
      start() {},
      stop() {},
    };
  }
  createGain() {
    return {
      gain: {
        setValueAtTime() {},
        exponentialRampToValueAtTime() {},
      },
      connect() {},
    };
  }
};
