import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { PARKS_DATA } from '../../constants';

const pick = (park: number, photo: number) => ({ ...PARKS_DATA[park].images[photo], place: PARKS_DATA[park].name });
const PRINTS = [pick(3, 2), pick(1, 2), pick(4, 1), pick(2, 2), pick(0, 0)];
const ANGLES = [-3, 4, -6, 6, -1.5];

/** Monte de fotos impressas: arraste a de cima (ou toque nela) para ver a próxima. */
const PhotoDeck: React.FC = () => {
  const [order, setOrder] = useState(PRINTS.map((_, i) => i));
  const next = () => setOrder(([first, ...rest]) => [...rest, first]);

  return (
    <div className="mx-auto w-full max-w-[430px]">
      <div className="relative mx-auto aspect-[4/5] w-[86%]">
        {PRINTS.map((print, id) => {
          const depth = order.indexOf(id);
          const top = depth === 0;
          return (
            <motion.figure
              key={print.src}
              drag={top ? 'x' : false}
              dragSnapToOrigin
              dragElastic={0.9}
              whileDrag={{ scale: 1.04, cursor: 'grabbing' }}
              onDragEnd={(_, info) => (Math.abs(info.offset.x) > 80 || Math.abs(info.velocity.x) > 500) && next()}
              onTap={() => top && next()}
              initial={false}
              animate={{ rotate: ANGLES[id], x: depth * 9, y: depth * -13, scale: 1 - depth * 0.035 }}
              transition={{ type: 'spring', stiffness: 190, damping: 22 }}
              style={{ zIndex: PRINTS.length - depth }}
              className="absolute inset-0 flex cursor-grab select-none flex-col rounded-[6px] bg-paper p-3 pb-0 shadow-[0_26px_44px_-18px_rgba(0,0,0,.85)] md:p-4 md:pb-0"
              aria-hidden={!top}
              tabIndex={-1}
            >
              <img src={print.src} alt={print.alt} loading="lazy" draggable={false} className="min-h-0 w-full flex-1 rounded-[2px] object-cover" />
              <figcaption className="py-4 text-center font-display text-[22px] font-medium leading-none text-ground">{print.place}</figcaption>
            </motion.figure>
          );
        })}
      </div>
      <div className="mt-9 flex items-center justify-center gap-4 text-[15px] text-muted">
        <span>Arraste a foto</span>
        <button type="button" onClick={next} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line px-5 font-semibold text-ink transition-colors hover:border-copper-light">
          <RotateCcw size={16} aria-hidden="true" />
          Próxima
        </button>
      </div>
    </div>
  );
};

export default PhotoDeck;
