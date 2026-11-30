/**
 * Lightweight IndexedDB + localStorage persistence for Pappu's Universe.
 * Supports:
 *  - Bundled photos placed in src/assets/photos/
 *  - User-uploaded photos persisted across refreshes in IndexedDB
 *  - Replace, delete, reorder, and caption edits
 *  - Bundled music placed in src/assets/music/ + user-uploaded audio persisted in IndexedDB
 */

const DB_NAME = 'pappus_universe_db';
const DB_VERSION = 1;
const PHOTO_STORE = 'photos';
const AUDIO_STORE = 'audio';
const TIMELINE_KEY = 'pappu_timeline_overrides_v1';
const HIDDEN_BUNDLED_KEY = 'pappu_hidden_bundled_photos_v1';
const BUNDLED_META_KEY = 'pappu_bundled_photo_meta_v1';

// Auto-discover any real photos placed inside src/assets/photos/
const bundledPhotoModules = import.meta.glob(
  '../assets/photos/*.{png,jpg,jpeg,webp,gif,avif,PNG,JPG,JPEG,WEBP}',
  { eager: true, import: 'default' }
);

// Auto-discover any royalty-free audio file placed inside src/assets/music/
const bundledMusicModules = import.meta.glob(
  '../assets/music/*.{mp3,wav,ogg,m4a,MP3,WAV,OGG}',
  { eager: true, import: 'default' }
);

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(PHOTO_STORE)) {
        db.createObjectStore(PHOTO_STORE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(AUDIO_STORE)) {
        db.createObjectStore(AUDIO_STORE, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

const memoryFallbackStores = {
  [PHOTO_STORE]: new Map(),
  [AUDIO_STORE]: new Map(),
};

async function idbGetAll(storeName) {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return Array.from(memoryFallbackStores[storeName]?.values() || []);
  }
}

async function idbPut(storeName, value) {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.put(value);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch {
    memoryFallbackStores[storeName]?.set(value.id, value);
    return value.id;
  }
}

async function idbDelete(storeName, key) {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    memoryFallbackStores[storeName]?.delete(key);
    return undefined;
  }
}

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export function getBundledPhotos(starterCaptions = []) {
  const hiddenIds = new Set(readJson(HIDDEN_BUNDLED_KEY, []));
  const metaMap = readJson(BUNDLED_META_KEY, {});
  const entries = Object.entries(bundledPhotoModules).sort(([a], [b]) => a.localeCompare(b));

  return entries
    .map(([path, url], index) => {
      const fileName = path.split('/').pop() || `photo-${index + 1}`;
      const id = `bundled:${fileName}`;
      if (hiddenIds.has(id)) return null;
      const savedMeta = metaMap[id] || {};
      const defaultCaption =
        starterCaptions[index % Math.max(starterCaptions.length, 1)] || 'Beautiful Memories ❤️';
      return {
        id,
        src: savedMeta.replacedSrc || url,
        caption: savedMeta.caption ?? defaultCaption,
        order: savedMeta.order ?? index,
        source: 'bundled',
        fileName,
      };
    })
    .filter(Boolean);
}

export async function loadGalleryPhotos(starterCaptions = []) {
  const bundled = getBundledPhotos(starterCaptions);
  const uploaded = await idbGetAll(PHOTO_STORE);
  const combined = [
    ...bundled,
    ...uploaded.map((item, idx) => ({
      ...item,
      source: 'uploaded',
      order: item.order ?? bundled.length + idx,
    })),
  ];
  return combined.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export async function saveUploadedPhoto(photo) {
  await idbPut(PHOTO_STORE, photo);
}

export async function updatePhotoRecord(photo, allPhotos) {
  if (photo.source === 'bundled') {
    const metaMap = readJson(BUNDLED_META_KEY, {});
    metaMap[photo.id] = {
      ...(metaMap[photo.id] || {}),
      caption: photo.caption,
      order: photo.order,
      replacedSrc: photo.replacedSrc || metaMap[photo.id]?.replacedSrc,
    };
    writeJson(BUNDLED_META_KEY, metaMap);
  } else {
    await idbPut(PHOTO_STORE, {
      id: photo.id,
      src: photo.src,
      caption: photo.caption,
      order: photo.order,
      fileName: photo.fileName || 'memory.jpg',
      createdAt: photo.createdAt || Date.now(),
    });
  }

  if (allPhotos) {
    await persistPhotoOrder(allPhotos);
  }
}

export async function persistPhotoOrder(orderedPhotos) {
  const metaMap = readJson(BUNDLED_META_KEY, {});
  for (let i = 0; i < orderedPhotos.length; i += 1) {
    const item = orderedPhotos[i];
    if (item.source === 'bundled') {
      metaMap[item.id] = {
        ...(metaMap[item.id] || {}),
        caption: item.caption,
        order: i,
        replacedSrc: item.replacedSrc || metaMap[item.id]?.replacedSrc,
      };
    } else {
      await idbPut(PHOTO_STORE, {
        id: item.id,
        src: item.src,
        caption: item.caption,
        order: i,
        fileName: item.fileName || 'memory.jpg',
        createdAt: item.createdAt || Date.now(),
      });
    }
  }
  writeJson(BUNDLED_META_KEY, metaMap);
}

export async function deleteGalleryPhoto(photo) {
  if (photo.source === 'bundled') {
    const hidden = new Set(readJson(HIDDEN_BUNDLED_KEY, []));
    hidden.add(photo.id);
    writeJson(HIDDEN_BUNDLED_KEY, [...hidden]);
  } else {
    await idbDelete(PHOTO_STORE, photo.id);
  }
}

export function loadTimelineOverrides() {
  return readJson(TIMELINE_KEY, {});
}

export function saveTimelineOverrides(overrides) {
  writeJson(TIMELINE_KEY, overrides);
}

export function getBundledMusicTrack() {
  const entries = Object.entries(bundledMusicModules).sort(([a], [b]) => a.localeCompare(b));
  if (!entries.length) return null;
  const [path, url] = entries[0];
  return {
    id: 'bundled-music',
    name: path.split('/').pop() || 'birthday-song.mp3',
    src: url,
    source: 'bundled',
  };
}

export async function loadCustomMusicTrack() {
  const items = await idbGetAll(AUDIO_STORE);
  return items[0] || null;
}

export async function saveCustomMusicTrack(file) {
  const dataUrl = await fileToDataUrl(file);
  const track = {
    id: 'custom-music',
    name: file.name,
    src: dataUrl,
    source: 'uploaded',
  };
  await idbPut(AUDIO_STORE, track);
  return track;
}

export async function clearCustomMusicTrack() {
  await idbDelete(AUDIO_STORE, 'custom-music');
}
