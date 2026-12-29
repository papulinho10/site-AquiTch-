import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { Photo, Ticket } from '../../types';
import Gallery from '../Gallery';

/** Todas as fotos do parque. Tocar em uma abre em tela cheia. */
const PhotoMosaic: React.FC<{ park: Ticket }> = ({ park }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  // A foto grande do mosaico é a de maior resolução que ainda não apareceu no topo da página.
  const photos = useMemo(() => {
    const weight = (photo: Photo) => (photo === park.cover.photo || photo.watermark ? 0 : photo.width);
    return [...park.images].sort((a, b) => weight(b) - weight(a));
  }, [park]);

  useEffect(() => {
    if (open === null) return;
    dialog.current?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <ul className="mosaic" data-count={photos.length}>
        {photos.map((photo, i) => (
          <motion.li
            key={photo.src}
            initial={{ clipPath: 'inset(100% 0% 0% 0% round 24px)', y: 60 }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 24px)', y: 0 }}
            viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            transition={{ duration: 1, delay: i * 0.09, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <button type="button" onClick={() => setOpen(i)} className="mosaic-tile" aria-label={`Ampliar foto: ${photo.alt}`}>
              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
              <span className="mosaic-zoom" aria-hidden="true">
                <Maximize2 size={20} />
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      <dialog ref={dialog} className="lightbox" aria-label={`Fotos: ${park.name}`} onClose={() => setOpen(null)}>
        {open !== null && (
          <>
            <Gallery key={open} full start={open} photos={photos} name={park.name} className="h-full w-full" />
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Fechar foto"
              className="absolute right-4 top-4 z-20 grid h-[52px] w-[52px] place-items-center rounded-full bg-paper text-ground transition-colors hover:bg-ember-light"
            >
              <X aria-hidden="true" />
            </button>
          </>
        )}
      </dialog>
    </>
  );
};

export default PhotoMosaic;
