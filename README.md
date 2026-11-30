# Pappu's Universe — The Ultimate Birthday Surprise 🎀

An interactive, ₹0-budget, pure-friendship birthday surprise website built with React, Vite, Framer Motion, and Lucide React for **Sartha Prapoorna (Pappu)**.

## Features
- **Cinematic Welcome Screen**: Animated 3D gift box, confetti bursts, fireworks, and music toggle (audio begins only after user interaction).
- **Grand Birthday Celebration Hero**: Animated tiered birthday cake with flickering candles, floating balloons, and **MAKE A WISH ✨** interaction.
- **Personal Framed Memory Gallery**: All 15 real photos curated inside five custom frame styles (Ribbon Polaroid, Champagne Gold, Royal Heritage, Botanical Pastel, Porcelain Cameo) with category filters, 3D tilt hover cards, and a fullscreen lightbox viewer.
- **Friendship Memory Timeline**: Five chapters (`Special Moments`, `Funny Memories`, `Happy Times`, `Beautiful Friendship`, `Future Wishes`) paired with curated memories.
- **Special Birthday Letter**: Interactive sealed envelope that unfolds with a smooth typewriter reveal.
- **Interactive Surprise Zone & 24+ Wish Generator**: Four interactive surprise cards plus a non-repeating wish deck.
- **Magical Grand Finale**: Dreamy night sky with twinkling stars, fireworks, and one-click replay.
- **Music Player**: Supports your royalty-free `.mp3`/`.wav`/`.ogg` file plus a built-in gentle music-box melody fallback.

---

## Adding or Updating Photos & Music

- All 15 curated photos are bundled in `src/assets/photos/` and mapped with custom frames and captions in `src/data/curatedPhotos.js`.
- To add your royalty-free birthday music file, drop an `.mp3`, `.wav`, or `.ogg` into `src/assets/music/` (or load one directly in the floating Music Player settings panel).
- Edit names, letter text, captions, or wishes anytime inside `src/data/birthdayData.js` and `src/data/wishes.js`.

---

## Local Development

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

---

## Free ₹0 Deployment Guide

### Method 1: Free Vercel Hosting (Easiest — 2 Minutes)
1. Create a free account at [github.com](https://github.com) and push this folder to a new repository:
   ```bash
   git init
   git add .
   git commit -m "Pappu's Universe Birthday Surprise"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/pappus-universe.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub (Free Hobby plan).
3. Click **Add New → Project** and select your `pappus-universe` repository.
4. Keep the detected **Vite** settings (`Build Command: npm run build`, `Output Directory: dist`).
5. Click **Deploy**. In under a minute you will get a free shareable `https://...vercel.app` link to send to Pappu!

### Method 2: Free GitHub Pages Hosting
1. Run `npm run build` to generate the `dist/` folder (already configured with `base: './'` in `vite.config.js`).
2. Push the repository to GitHub.
3. In your GitHub repository, open **Settings → Pages**, or use a GitHub Actions workflow to publish the `dist/` folder to GitHub Pages.
4. Share your `https://<YOUR-USERNAME>.github.io/<REPO-NAME>/` URL!
