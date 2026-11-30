import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music, Pause, Play, SlidersHorizontal, Trash2, Upload, Volume2, VolumeX } from 'lucide-react';
import {
  clearCustomMusicTrack,
  getBundledMusicTrack,
  loadCustomMusicTrack,
  saveCustomMusicTrack,
} from '../utils/storage';

// Gentle "Happy Birthday" melody notes in Hz for the zero-dependency music box fallback
const MUSIC_BOX_NOTES = [
  { freq: 392.0, dur: 0.35 },
  { freq: 392.0, dur: 0.25 },
  { freq: 440.0, dur: 0.55 },
  { freq: 392.0, dur: 0.55 },
  { freq: 523.25, dur: 0.55 },
  { freq: 493.88, dur: 0.95 },

  { freq: 392.0, dur: 0.35 },
  { freq: 392.0, dur: 0.25 },
  { freq: 440.0, dur: 0.55 },
  { freq: 392.0, dur: 0.55 },
  { freq: 587.33, dur: 0.55 },
  { freq: 523.25, dur: 0.95 },

  { freq: 392.0, dur: 0.35 },
  { freq: 392.0, dur: 0.25 },
  { freq: 783.99, dur: 0.55 },
  { freq: 659.25, dur: 0.55 },
  { freq: 523.25, dur: 0.55 },
  { freq: 493.88, dur: 0.55 },
  { freq: 440.0, dur: 0.85 },

  { freq: 698.46, dur: 0.35 },
  { freq: 698.46, dur: 0.25 },
  { freq: 659.25, dur: 0.55 },
  { freq: 523.25, dur: 0.55 },
  { freq: 587.33, dur: 0.55 },
  { freq: 523.25, dur: 1.15 },
];

export default function MusicPlayer({
  isPlaying,
  isMuted,
  volume,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
}) {
  const [panelOpen, setPanelOpen] = useState(false);
  const [track, setTrack] = useState(() => getBundledMusicTrack());
  const [statusMsg, setStatusMsg] = useState('');
  const audioRef = useRef(null);
  const fileInputRef = useRef(null);
  const synthTimerRef = useRef(null);
  const audioCtxRef = useRef(null);
  const noteIdxRef = useRef(0);

  useEffect(() => {
    let mounted = true;
    loadCustomMusicTrack().then((saved) => {
      if (mounted && saved) {
        setTrack(saved);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Stop Web Audio music box cleanly
  const stopMusicBox = () => {
    if (synthTimerRef.current) {
      window.clearTimeout(synthTimerRef.current);
      synthTimerRef.current = null;
    }
  };

  // Play gentle chime notes when no MP3 file has been added yet
  useEffect(() => {
    const audioEl = audioRef.current;

    if (track) {
      stopMusicBox();
      if (!audioEl) return undefined;
      audioEl.volume = isMuted ? 0 : volume;
      audioEl.muted = isMuted;

      if (isPlaying) {
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            setStatusMsg('Tap play once more to enable audio on this browser.');
          });
        }
      } else {
        audioEl.pause();
      }
      return undefined;
    }

    // Fallback Music Box Synthesizer
    if (!isPlaying || isMuted) {
      stopMusicBox();
      return undefined;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return undefined;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextClass();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    let cancelled = false;
    const playNextNote = () => {
      if (cancelled || !isPlaying || isMuted) return;
      const note = MUSIC_BOX_NOTES[noteIdxRef.current % MUSIC_BOX_NOTES.length];
      noteIdxRef.current += 1;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, ctx.currentTime);

      const peak = Math.max(0.01, volume * 0.14);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(peak, ctx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + note.dur * 0.95);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + note.dur);

      synthTimerRef.current = window.setTimeout(playNextNote, note.dur * 1000);
    };

    playNextNote();

    return () => {
      cancelled = true;
      stopMusicBox();
    };
  }, [track, isPlaying, isMuted, volume]);

  const handleUploadAudio = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const saved = await saveCustomMusicTrack(file);
      setTrack(saved);
      setStatusMsg(`Loaded "${file.name}"`);
    } catch {
      setStatusMsg('Could not load that audio file.');
    }
    event.target.value = '';
  };

  const handleResetTrack = async () => {
    await clearCustomMusicTrack();
    setTrack(getBundledMusicTrack());
    setStatusMsg('Switched back to default celebration melody.');
  };

  return (
    <div className="music-dock" aria-label="Background music player">
      {track && <audio ref={audioRef} src={track.src} loop preload="auto" />}

      <AnimatePresence>
        {panelOpen && (
          <motion.div
            className="music-panel"
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
              <strong style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Music size={15} /> Celebration Music
              </strong>
              <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                {track ? track.name : 'Music Box Melody'}
              </span>
            </div>

            <label
              htmlFor="music-volume-slider"
              style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.82rem', marginBottom: '0.8rem' }}
            >
              <span>Volume</span>
              <input
                id="music-volume-slider"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                style={{ flex: 1, accentColor: '#ec4899' }}
              />
              <span>{isMuted ? '0%' : `${Math.round(volume * 100)}%`}</span>
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              className="sr-only"
              onChange={handleUploadAudio}
            />

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              <button
                type="button"
                className="icon-chip-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={13} /> Upload Royalty-Free MP3
              </button>

              {track?.source === 'uploaded' && (
                <button
                  type="button"
                  className="icon-chip-btn danger"
                  onClick={handleResetTrack}
                >
                  <Trash2 size={13} /> Reset
                </button>
              )}
            </div>

            {statusMsg && (
              <p style={{ margin: '0.55rem 0 0', fontSize: '0.76rem', color: 'var(--ink-secondary)' }}>
                {statusMsg}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="music-pill">
        <button
          type="button"
          className="music-icon-btn"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause celebration music' : 'Play celebration music'}
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
        </button>

        <button
          type="button"
          className="music-icon-btn soft"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-primary)', paddingRight: '0.2rem' }}>
          {isPlaying && !isMuted ? 'Playing' : isMuted ? 'Muted' : 'Paused'}
        </span>

        <button
          type="button"
          className="music-icon-btn soft"
          onClick={() => setPanelOpen((prev) => !prev)}
          aria-label="Open music volume and track settings"
          aria-expanded={panelOpen}
        >
          <SlidersHorizontal size={15} />
        </button>
      </div>
    </div>
  );
}
