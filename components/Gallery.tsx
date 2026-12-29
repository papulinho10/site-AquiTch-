import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Photo } from '../types';

interface GalleryProps {
  photos: Photo[];
  /** Nome do parque, usado nos botões para leitores de tela. */
  name: string;
  className?: string;
  /** Fotos que aparecem já na primeira tela não devem esperar a rolagem. */
  eager?: boolean;
  /** Foto que abre primeiro. */
  start?: number;
  /** Tela cheia: mostra a foto inteira, sem cortar, e aceita as setas do teclado. */
  full?: boolean;
}

const mod = (value: number, size: number) => ((value % size) + size) % size;

/** Fotos com setas, bolinhas e deslize no celular. A nova foto abre por cima da anterior como uma cortina. */
const Gallery: React.FC<GalleryProps> = ({ photos, name, className = '', eager = false, start = 0, full = false }) => {
  const [{ index, side }, setView] = useState({ index: start, side: 1 });
  const wanted = useRef(start);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const show = (next: number, direction: number) => {
    wanted.current = mod(next, photos.length);
    const target = wanted.current;
    const picture = new Image();
    picture.src = photos[target].src;
    picture
      .decode()
      .catch(() => undefined)
      .then(() => wanted.current === target && setView({ index: target, side: direction }));
  };

  useEffect(() => {
    if (!full) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') show(wanted.current - 1, -1);
      if (event.key === 'ArrowRight') show(wanted.current + 1, 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [full, photos]);

  const arrow =
    'absolute top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-ground/75 text-ink transition duration-300 hover:bg-ember hover:text-ground';

  return (
    <div
      className={`relative touch-pan-y overflow-hidden ${full ? '' : 'bg-raised'} ${className}`}
      role="group"
      aria-label={`Fotos: ${name}`}
      onTouchStart={(event) => (touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY })}
      onTouchEnd={(event) => {
        if (!touch.current) return;
        const x = event.changedTouches[0].clientX - touch.current.x;
        const y = event.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) show(wanted.current + (x < 0 ? 1 : -1), x < 0 ? 1 : -1);
      }}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={photos[index].src}
          alt={photos[index].alt}
          loading={eager || full || index > 0 ? 'eager' : 'lazy'}
          draggable={false}
          className={`absolute inset-0 h-full w-full ${full ? 'object-contain' : 'object-cover'}`}
          initial={{ clipPath: side > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)', scale: full ? 1 : 1.16 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
          exit={full ? { opacity: 0 } : { scale: 1.05 }}
          transition={{ duration: 0.75, ease: [0.65, 0, 0.2, 1] }}
        />
      </AnimatePresence>

      {photos.length > 1 && (
        <>
          <button type="button" onClick={() => show(wanted.current - 1, -1)} className={`${arrow} left-3`} aria-label={`Foto anterior de ${name}`}>
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => show(wanted.current + 1, 1)} className={`${arrow} right-3`} aria-label={`Próxima foto de ${name}`}>
            <ChevronRight size={24} aria-hidden="true" />
          </button>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center gap-2 bg-gradient-to-t from-black/60 to-transparent pb-4 pt-10" aria-hidden="true">
            {photos.map((photo, i) => (
              <span key={photo.src} className={`h-[7px] rounded-full transition-all duration-500 ${i === index ? 'w-7 bg-ember-light' : 'w-[7px] bg-ink/70'}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Gallery;
