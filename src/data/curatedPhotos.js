/**
 * Curated photo gallery & timeline photo configuration for Pappu's Universe.
 * Every photo uses a frame style, natural aspect ratio, and focal position
 * tailored to its exact pixel dimensions and subject framing.
 */

import pappu01 from '../assets/photos/pappu-01.jpg';
import pappu02 from '../assets/photos/pappu-02.jpg';
import pappu03 from '../assets/photos/pappu-03.jpg';
import pappu04 from '../assets/photos/pappu-04.jpg';
import pappu05 from '../assets/photos/pappu-05.jpg';
import pappu06 from '../assets/photos/pappu-06.jpg';
import pappu07 from '../assets/photos/pappu-07.jpg';
import pappu08 from '../assets/photos/pappu-08.jpg';
import pappu09 from '../assets/photos/pappu-09.jpg';
import pappu10 from '../assets/photos/pappu-10.jpg';
import pappu11 from '../assets/photos/pappu-11.jpg';
import pappu12 from '../assets/photos/pappu-12.jpg';
import pappu13 from '../assets/photos/pappu-13.jpg';
import pappu14 from '../assets/photos/pappu-14.jpg';
import pappu15 from '../assets/photos/pappu-15.jpg';

export const CURATED_PHOTOS = [
  {
    id: 'pappu-12',
    src: pappu12,
    caption: 'Birthday Joy & Sweetest Smiles 🎂',
    badge: 'Celebration Glow',
    category: 'celebration',
    frameType: 'celebration-gold',
    aspectRatio: '9 / 14',
    objectPosition: 'center 42%',
  },
  {
    id: 'pappu-01',
    src: pappu01,
    caption: 'Beautiful Memories ❤️',
    badge: 'Warm Golden Glow',
    category: 'candid',
    frameType: 'ribbon-polaroid',
    aspectRatio: '4 / 5',
    objectPosition: 'center 42%',
  },
  {
    id: 'pappu-11',
    src: pappu11,
    caption: 'Unforgettable Moments ✨',
    badge: 'Royal Heritage',
    category: 'heritage',
    frameType: 'royal-heritage',
    aspectRatio: '9 / 14.5',
    objectPosition: 'center 32%',
  },
  {
    id: 'pappu-04',
    src: pappu04,
    caption: 'Simply Amazing 🌸',
    badge: 'Sunny Day Vibes',
    category: 'candid',
    frameType: 'botanical-pastel',
    aspectRatio: '3 / 4',
    objectPosition: 'center 24%',
  },
  {
    id: 'pappu-07',
    src: pappu07,
    caption: 'Always Smiling 😊',
    badge: 'Bouquet & Joy',
    category: 'celebration',
    frameType: 'celebration-gold',
    aspectRatio: '2 / 3',
    objectPosition: 'center 22%',
  },
  {
    id: 'pappu-09',
    src: pappu09,
    caption: 'Pure Sunshine & Grace 🌼',
    badge: 'Close-Up Portrait',
    category: 'candid',
    frameType: 'botanical-pastel',
    aspectRatio: '16 / 9.5',
    objectPosition: 'center 20%',
  },
  {
    id: 'pappu-02',
    src: pappu02,
    caption: 'Forever Awesome 🎀',
    badge: 'Ribbon & Jhumkas',
    category: 'candid',
    frameType: 'ribbon-polaroid',
    aspectRatio: '9 / 14',
    objectPosition: 'center 18%',
  },
  {
    id: 'pappu-10',
    src: pappu10,
    caption: 'Make a Golden Birthday Wish ✨',
    badge: 'Candlelight Moment',
    category: 'celebration',
    frameType: 'celebration-gold',
    aspectRatio: '9 / 14',
    objectPosition: 'center 48%',
  },
  {
    id: 'pappu-15',
    src: pappu15,
    caption: 'Peaceful Skies & Bright Dreams 🌷',
    badge: 'Temple Serenity',
    category: 'heritage',
    frameType: 'royal-heritage',
    aspectRatio: '9 / 14.5',
    objectPosition: 'center 28%',
  },
  {
    id: 'pappu-03',
    src: pappu03,
    caption: 'Effortless Smile Everywhere 🌟',
    badge: 'City Stroll',
    category: 'candid',
    frameType: 'botanical-pastel',
    aspectRatio: '3 / 4',
    objectPosition: 'center 26%',
  },
  {
    id: 'pappu-08',
    src: pappu08,
    caption: 'Radiant Pink Celebration Vibes 💖',
    badge: 'Festive Mirror',
    category: 'candid',
    frameType: 'ribbon-polaroid',
    aspectRatio: '9 / 14.5',
    objectPosition: 'center 26%',
  },
  {
    id: 'pappu-14',
    src: pappu14,
    caption: 'Timeless Grace & Classic Charm 🏛️',
    badge: 'Carved Doors',
    category: 'heritage',
    frameType: 'royal-heritage',
    aspectRatio: '9 / 14.5',
    objectPosition: 'center 32%',
  },
  {
    id: 'pappu-05',
    src: pappu05,
    caption: 'Playful Sparks & Happy Hearts 💛',
    badge: 'Sweet Mirror Snap',
    category: 'candid',
    frameType: 'ribbon-polaroid',
    aspectRatio: '2 / 3',
    objectPosition: 'center 20%',
  },
  {
    id: 'pappu-06',
    src: pappu06,
    caption: 'One-in-a-Million Friend 💎',
    badge: 'Porcelain Cameo',
    category: 'candid',
    frameType: 'cameo-oval',
    aspectRatio: '4 / 4.8',
    objectPosition: '50% 38%',
    zoomScale: 1.55,
  },
  {
    id: 'pappu-13',
    src: pappu13,
    caption: 'Golden Hour Candid Moments 🌻',
    badge: 'Warm Sunshine',
    category: 'candid',
    frameType: 'botanical-pastel',
    aspectRatio: '9 / 14',
    objectPosition: 'center 22%',
  },
];

export const TIMELINE_PHOTOS = {
  'special-moments': {
    src: pappu11,
    caption: 'Royal Palace Magic ✨',
    badge: 'Royal Heritage',
    frameType: 'royal-heritage',
    aspectRatio: '9 / 14',
    objectPosition: 'center 32%',
  },
  'funny-memories': {
    src: pappu05,
    caption: 'Giggles & Sweet Mirror Snaps 💛',
    badge: 'Playful Snap',
    frameType: 'ribbon-polaroid',
    aspectRatio: '2 / 2.9',
    objectPosition: 'center 18%',
  },
  'happy-times': {
    src: pappu12,
    caption: 'Cake, Roses & Pure Happiness 🎂',
    badge: 'Birthday Joy',
    frameType: 'celebration-gold',
    aspectRatio: '9 / 13.8',
    objectPosition: 'center 42%',
  },
  'beautiful-friendship': {
    src: pappu07,
    caption: 'Warm Smiles & Bright Blooms 🌸',
    badge: 'Always Smiling',
    frameType: 'botanical-pastel',
    aspectRatio: '2 / 2.85',
    objectPosition: 'center 22%',
  },
  'future-wishes': {
    src: pappu15,
    caption: 'Blessings & Bright Horizons 🌷',
    badge: 'Bright Future',
    frameType: 'royal-heritage',
    aspectRatio: '9 / 14',
    objectPosition: 'center 28%',
  },
};

export const GALLERY_FILTERS = [
  { id: 'all', label: 'All 15 Memories ✨' },
  { id: 'celebration', label: 'Celebration 🎂' },
  { id: 'heritage', label: 'Heritage & Grace 🏛️' },
  { id: 'candid', label: 'Candid & Cute 🎀' },
];
