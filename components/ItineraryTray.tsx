import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { PARKS_DATA } from '../constants';
import { useItinerary } from '../context/Itinerary';
import { itineraryMessage } from '../lib/itinerary';
import { whatsappLink } from '../lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

/** Barra que aparece nas páginas de ingressos quando o visitante separa parques para o roteiro. */
const ItineraryTray: React.FC = () => {
  const { pathname } = useLocation();
  const { selected, clear } = useItinerary();
  const parks = PARKS_DATA.filter((park) => selected.includes(park.id));
  const visible = pathname.startsWith('/ingressos') && parks.length > 0;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Meu roteiro"
          className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-[640px] items-center gap-3 rounded-[22px] border border-copper-dark bg-raised p-3 pl-4 shadow-[0_24px_50px_-12px_rgba(0,0,0,.9)] md:bottom-6 md:gap-5 md:pl-5"
          initial={{ y: 140 }}
          animate={{ y: 0 }}
          exit={{ y: 140 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        >
          <div className="hidden -space-x-3 sm:flex" aria-hidden="true">
            {parks.slice(0, 4).map((park) => (
              <img key={park.id} src={park.cover.photo.mini} alt="" className="h-11 w-11 rounded-full border-2 border-raised object-cover" />
            ))}
          </div>
          <p className="min-w-0 flex-1 text-[15px] font-semibold leading-snug max-sm:max-w-[96px]" aria-live="polite">
            {parks.length === 1 ? '1 passeio no roteiro' : `${parks.length} passeios no roteiro`}
          </p>
          <a
            href={whatsappLink(itineraryMessage({ parks: selected }))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ember ml-auto !min-h-[48px] !px-5 !py-2 !text-[15px]"
          >
            <WhatsAppIcon size={18} />
            <span><span className="max-sm:sr-only">Pedir no </span>WhatsApp</span>
          </a>
          <button type="button" onClick={clear} aria-label="Limpar roteiro" className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted hover:text-ink">
            <X size={20} aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ItineraryTray;
