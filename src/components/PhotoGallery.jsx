import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CURATED_PHOTOS, GALLERY_FILTERS } from '../data/curatedPhotos';

function FramedPhotoCard({ photo, index, onOpenLightbox }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 7 });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const slightRotation = (index % 2 === 0 ? -1 : 1) * ((index % 3) * 0.55 + 0.35);

  return (
    <motion.article
      layout
      className={`polaroid-card frame-${photo.frameType}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.28) }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: `perspective(850px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotate(${slightRotation}deg)`,
      }}
    >
      <div
        className="polaroid-photo-frame"
        style={{ aspectRatio: photo.aspectRatio || '3 / 4' }}
      >
        <img
          src={photo.src}
          alt={photo.caption}
          loading="lazy"
          onClick={() => onOpenLightbox(photo.id)}
          style={{
            objectPosition: photo.objectPosition || 'center center',
            transform: photo.zoomScale ? `scale(${photo.zoomScale})` : undefined,
          }}
        />
        <span className="polaroid-frame-badge">{photo.badge}</span>
      </div>

      <div className="polaroid-caption-row">
        <span className="polaroid-caption-text">{photo.caption}</span>
      </div>
    </motion.article>
  );
}

export default function PhotoGallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxPhotoId, setLightboxPhotoId] = useState(null);

  const visiblePhotos =
    activeFilter === 'all'
      ? CURATED_PHOTOS
      : CURATED_PHOTOS.filter((photo) => photo.category === activeFilter);

  const lightboxIndex = lightboxPhotoId
    ? visiblePhotos.findIndex((photo) => photo.id === lightboxPhotoId)
    : -1;

  // Close lightbox on Escape & navigate with arrow keys
  useEffect(() => {
    if (lightboxIndex < 0) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxPhotoId(null);
      if (e.key === 'ArrowRight') {
        const next = visiblePhotos[(lightboxIndex + 1) % visiblePhotos.length];
        if (next) setLightboxPhotoId(next.id);
      }
      if (e.key === 'ArrowLeft') {
        const prev =
          visiblePhotos[(lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length];
        if (prev) setLightboxPhotoId(prev.id);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visiblePhotos]);

  const currentLightboxPhoto = lightboxIndex >= 0 ? visiblePhotos[lightboxIndex] : null;

  return (
    <section id="gallery" className="section-wrapper" aria-label="Personal Photo Gallery">
      <div className="section-header">
        <span className="section-eyebrow">
          <Camera size={14} /> Memory Universe
        </span>
        <h2 className="section-title">Pappu&apos;s Framed Memory Gallery</h2>
        <p className="section-subtitle">
          Every smile, sunlit moment, heritage visit, and birthday celebration curated inside custom
          pastel &amp; champagne-gold frames. Tap any photo to view it fullscreen!
        </p>
      </div>

      <div className="gallery-filters" role="tablist" aria-label="Filter photo memories">
        {GALLERY_FILTERS.map((filter) => (
          <button
            key={filter.id}
            type="button"
            role="tab"
            aria-selected={activeFilter === filter.id}
            className={`gallery-filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="masonry-grid">
        {visiblePhotos.map((photo, index) => (
          <FramedPhotoCard
            key={photo.id}
            photo={photo}
            index={index}
            onOpenLightbox={setLightboxPhotoId}
          />
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {currentLightboxPhoto && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhotoId(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen photo viewer"
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="icon-chip-btn"
                onClick={() => setLightboxPhotoId(null)}
                aria-label="Close photo viewer"
                style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', zIndex: 2 }}
              >
                <X size={16} />
              </button>

              <img src={currentLightboxPhoto.src} alt={currentLightboxPhoto.caption} />
              <p className="lightbox-caption">{currentLightboxPhoto.caption}</p>

              {visiblePhotos.length > 1 && (
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.85rem' }}>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      const prev =
                        visiblePhotos[
                          (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                        ];
                      if (prev) setLightboxPhotoId(prev.id);
                    }}
                  >
                    <ChevronLeft size={16} /> Prev
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      const next = visiblePhotos[(lightboxIndex + 1) % visiblePhotos.length];
                      if (next) setLightboxPhotoId(next.id);
                    }}
                  >
                    Next <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
