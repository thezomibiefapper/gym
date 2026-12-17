import { useEffect, useRef } from 'react';
import { PHOTOS, img } from '../data/gymData';
import { ChevronLeft, ChevronRight, Close } from './Icons';

type Props = {
  index: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

export function Lightbox({ index, onClose, onPrev, onNext }: Props) {
  const open = index !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose, onPrev, onNext]);

  if (!open) return null;
  const p = PHOTOS[index];

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={`Photo: ${p.title}`} onClick={onClose}>
      <div className="lb-inner" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="lb-btn lb-close" onClick={onClose} aria-label="Close gallery">
          <Close width={22} height={22} />
        </button>

        <div
          className="lb-stage"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 48) (dx < 0 ? onNext : onPrev)();
            touchX.current = null;
          }}
        >
          <img key={p.src} src={img(p.src)} alt={p.alt} />
        </div>

        <div className="lb-bar">
          <div className="lb-cap">
            <b>{p.title}</b>
            <span>{p.note}</span>
          </div>
          <div className="lb-count">
            {String(index + 1).padStart(2, '0')} <i>/ {String(PHOTOS.length).padStart(2, '0')}</i>
          </div>
          <div className="lb-nav">
            <button type="button" className="lb-btn" onClick={onPrev} aria-label="Previous photo">
              <ChevronLeft width={22} height={22} />
            </button>
            <button type="button" className="lb-btn" onClick={onNext} aria-label="Next photo">
              <ChevronRight width={22} height={22} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
