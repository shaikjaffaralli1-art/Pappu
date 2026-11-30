/**
 * Central configuration for Pappu's Universe.
 * Edit names, messages, captions, timeline milestones, and surprise texts here.
 * All content is strictly friendship-based.
 */

export const BIRTHDAY_PERSON = {
  fullName: 'Sartha Prapoorna',
  nickname: 'Pappu',
  birthDate: '1st December 2003',
  birthdayDate: '1st December',
  relationshipNote: 'Pure Friendship Celebration',
};

export const WELCOME_CONTENT = {
  eyebrow: '1st December 2003 • A Special Friendship Surprise',
  headline: 'HEY PAPPU! 🎀',
  subtext: 'A little 1st December birthday surprise has been created just for you...',
  ctaLabel: 'OPEN YOUR SURPRISE 🎁',
  hint: 'Tap the gift box or button to begin with music & sparkles',
};

export const HERO_CONTENT = {
  badge: 'Since 1st December 2003 • Pure Friendship Edition ✨',
  dateLabel: '🎂 Born 1st December 2003 • Happy Birthday!',
  titleLine1: 'HAPPY BIRTHDAY',
  titleLine2: 'SARTHA PRAPOORNA',
  subtitle: 'Today is your special day, Pappu! 🌸',
  description:
    'Celebrating the wonderful person born on 1st December 2003 — welcome to a little universe crafted to honor your kindness, your bright energy, and every moment of laughter you bring into the world.',
  wishButtonLabel: 'MAKE A WISH ✨',
  wishGrantedText:
    'Your 1st December birthday wish has been sent to the stars! May every bright dream of yours come true, Pappu! 🌟',
};

export const STARTER_GALLERY_CAPTIONS = [
  'Beautiful Memories ❤️',
  'Always Smiling 😊',
  'Unforgettable Moments ✨',
  'Simply Amazing 🌸',
  'Forever Awesome 🎀',
];

export const TIMELINE_CONTENT = {
  eyebrow: 'Chapter by Chapter',
  heading: 'LITTLE MOMENTS, BEAUTIFUL MEMORIES',
  subtitle:
    'Every great friendship is built out of tiny ordinary days that turn into treasured stories.',
  milestones: [
    {
      id: 'special-moments',
      category: 'Special Moments',
      badge: 'Chapter 01 ✨',
      title: 'Special Moments',
      caption:
        'Those golden days when simple conversations turned into memories we still smile about.',
      accent: 'pink',
      iconName: 'Sparkles',
    },
    {
      id: 'funny-memories',
      category: 'Funny Memories',
      badge: 'Chapter 02 😂',
      title: 'Funny Memories',
      caption:
        'Unplanned inside jokes, endless giggles, and laughing until our cheeks hurt for no reason at all.',
      accent: 'peach',
      iconName: 'Smile',
    },
    {
      id: 'happy-times',
      category: 'Happy Times',
      badge: 'Chapter 03 🌸',
      title: 'Happy Times',
      caption:
        'Celebrating little wins, sharing good vibes, and turning ordinary afternoons into bright memories.',
      accent: 'lavender',
      iconName: 'Sun',
    },
    {
      id: 'beautiful-friendship',
      category: 'Beautiful Friendship',
      badge: 'Chapter 04 🎀',
      title: 'Beautiful Friendship',
      caption:
        'Grateful for a genuine friend like you — thoughtful, warm-hearted, and always so uplifting to be around.',
      accent: 'purple',
      iconName: 'HeartHandshake',
    },
    {
      id: 'future-wishes',
      category: 'Future Wishes',
      badge: 'Chapter 05 🌟',
      title: 'Future Wishes',
      caption:
        'Here is to bigger dreams, new adventures, boundless success, and countless happy chapters ahead!',
      accent: 'gold',
      iconName: 'Star',
    },
  ],
};

export const LETTER_CONTENT = {
  eyebrow: 'A Note From Your Friend',
  heading: 'A Special Birthday Letter',
  envelopePrompt: 'Click the sealed envelope to unfold your letter 💌',
  sealText: 'For Pappu 🎀',
  body: `Dear Pappu,

Happy Birthday! ❤️

Some people make ordinary moments feel special, and you are one of those wonderful friends.

May your life always be filled with happiness, laughter, success, and beautiful memories.

Keep smiling, keep dreaming, and keep being the amazing person you are.

I hope this new year brings you countless opportunities and everything you wish for.

Thank you for being a wonderful friend.

Once again, Happy Birthday, Sartha Prapoorna!

Stay happy, stay blessed, and keep shining!

Your Friend ❤️`,
};

export const SURPRISE_CARDS_DATA = [
  {
    id: 'compliment',
    title: 'A LITTLE COMPLIMENT 🌸',
    subtitle: 'Tap for a genuine friendship boost',
    actionLabel: 'Reveal Compliment',
    theme: 'pink',
  },
  {
    id: 'wish',
    title: 'BIRTHDAY WISHES 🎂',
    subtitle: 'Unbox a bright wish for your year ahead',
    actionLabel: 'Open Wish',
    theme: 'lavender',
  },
  {
    id: 'gallery',
    title: 'MEMORY UNIVERSE 📸',
    subtitle: 'Jump straight into your photo constellation',
    actionLabel: 'Open Gallery',
    theme: 'peach',
  },
  {
    id: 'finale-surprise',
    title: 'FINAL SURPRISE 🎁',
    subtitle: 'Launch a shower of birthday magic & fireworks',
    actionLabel: 'Trigger Magic',
    theme: 'gold',
  },
];

export const FINALE_CONTENT = {
  eyebrow: '1st December 2003 • Under a Sky Full of Wishes',
  lead: 'DEAR PAPPU...',
  message:
    'May your smile never fade, your dreams keep growing, and your life be filled with endless happiness.',
  highlight: 'YOU ARE AMAZING!',
  signoff: 'HAPPY BIRTHDAY, SARTHA PRAPOORNA! 🎂',
  replayLabel: 'EXPERIENCE THE SURPRISE AGAIN ❤️',
};

export const NAV_ITEMS = [
  { id: 'hero', label: 'Celebration' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'timeline', label: 'Memories' },
  { id: 'letter', label: 'Letter' },
  { id: 'surprises', label: 'Surprises' },
  { id: 'wishes', label: 'Wishes' },
  { id: 'finale', label: 'Finale' },
];
