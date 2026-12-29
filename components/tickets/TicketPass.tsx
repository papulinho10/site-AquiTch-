import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { buyMessage, whatsappLink } from '../../lib/whatsapp';
import { Ticket } from '../../types';
import AddToItinerary from '../AddToItinerary';
import WhatsAppIcon from '../WhatsAppIcon';

interface TicketPassProps {
  park: Ticket;
  heading?: 'h2' | 'h3';
  /** Fotos que aparecem já na primeira tela não devem esperar a rolagem. */
  eager?: boolean;
  /** Segundo botão do canhoto: abrir a página do parque ou guardar no roteiro. */
  second?: 'details' | 'itinerary';
}

/** Um parque em forma de ingresso. O mouse folheia as fotos e o canhoto se destaca na compra. */
const TicketPass: React.FC<TicketPassProps> = ({ park, heading: Heading = 'h2', eager, second = 'itinerary' }) => {
  const [torn, setTorn] = useState(false);
  const [awake, setAwake] = useState(false); // as outras fotos só carregam quando o mouse chega
  const [open, setOpen] = useState(0);
  const photos = park.images.filter((photo) => !photo.watermark);
  const page = `/ingressos/${park.slug}`;
  const secondClass =
    'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-ground/35 px-[18px] text-[15px] font-semibold transition-colors hover:border-ground aria-pressed:border-ground aria-pressed:bg-ground aria-pressed:text-paper';

  const browse = (event: React.PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    setAwake(true);
    setOpen(Math.min(Math.floor(((event.clientX - box.left) / box.width) * photos.length), photos.length - 1));
  };

  return (
    <article className="pass">
      <div className="pass-main" onPointerMove={browse} onPointerLeave={() => setOpen(0)}>
        <div className="pass-photo">
          {photos.map(
            (photo, i) =>
              (i === 0 || awake) && (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={i === 0 ? photo.alt : ''}
                  width={photo.width}
                  height={photo.height}
                  loading={eager || i > 0 ? 'eager' : 'lazy'}
                  draggable={false}
                  className={i <= open ? 'is-open' : ''}
                />
              ),
          )}
          <span className="pass-count" aria-hidden="true">
            {photos.map((photo, i) => (
              <span key={photo.src} className={i === open ? 'bg-ember-light' : 'bg-ink/60'} />
            ))}
          </span>
        </div>
        <p className="pass-city">
          <MapPin size={15} strokeWidth={2.4} className="text-ember-light" aria-hidden="true" />
          {park.city}
        </p>
        <div className="flex flex-1 flex-col px-6 pb-5 pt-5">
          <Heading className="text-[clamp(1.65rem,2.1vw,1.85rem)]">
            <Link to={page} className="pass-link">
              {park.name}
              <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
          </Heading>
          <p className="pass-hook">{park.hook}</p>
          <ul className="mt-4 grid gap-1.5 text-[15.5px] font-medium leading-snug">
            {park.features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <span className="diamond !h-[7px] !w-[7px]" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`pass-stub ${torn ? 'is-torn' : ''}`} onAnimationEnd={() => setTorn(false)}>
        <a href={whatsappLink(buyMessage(park))} target="_blank" rel="noopener noreferrer" onClick={() => setTorn(true)} className="btn btn-ember !min-h-[48px] flex-1 !gap-2.5 !px-4 !py-2">
          <WhatsAppIcon size={18} />
          Comprar
          <span className="sr-only">ingresso para {park.name}</span>
        </a>
        {second === 'itinerary' ? (
          <AddToItinerary park={park} short className={secondClass} />
        ) : (
          <Link to={page} className={secondClass}>
            Ver mais
            <span className="sr-only">sobre {park.name}</span>
          </Link>
        )}
      </div>
    </article>
  );
};

export default TicketPass;
