import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORY_LABELS } from '../../constants';
import { buyMessage, whatsappLink } from '../../lib/whatsapp';
import { Ticket } from '../../types';
import AddToItinerary from '../AddToItinerary';
import Gallery from '../Gallery';
import Label from '../Label';
import WhatsAppIcon from '../WhatsAppIcon';

/** Um parque em forma de ingresso: fotos, informações e o canhoto que se destaca na compra. */
const TicketPass: React.FC<{ park: Ticket; eager?: boolean }> = ({ park, eager }) => {
  const [torn, setTorn] = useState(false);

  return (
    <article className="pass">
      <div className="pass-main">
        <Gallery photos={park.images} name={park.name} eager={eager} className="aspect-[4/3] lg:aspect-auto" />
        <div className="flex flex-col p-6 pb-8 sm:p-9 lg:p-10">
          <Label>{CATEGORY_LABELS[park.category]}</Label>
          <h2 className="mt-4 text-[clamp(1.9rem,2.9vw,2.7rem)]">
            <Link to={`/ingressos/${park.slug}`} className="transition-colors hover:text-ember-light">{park.name}</Link>
          </h2>
          <p className="mt-4 text-[16.5px] text-muted">{park.description}</p>
          <ul className="mb-6 mt-5 flex flex-wrap gap-2">
            {park.features.map((feature) => (
              <li key={feature} className="rounded-full border border-line px-3.5 py-1 text-[15px]">{feature}</li>
            ))}
          </ul>
          <Link to={`/ingressos/${park.slug}`} className="text-link mt-auto self-start">
            Ver detalhes
            <ArrowRight size={20} aria-hidden="true" />
            <span className="sr-only">de {park.name}</span>
          </Link>
        </div>
      </div>

      <div className={`pass-stub sm:max-lg:flex-row sm:max-lg:[&>*]:flex-1 ${torn ? 'is-torn' : ''}`} onAnimationEnd={() => setTorn(false)}>
        <span className="barcode" aria-hidden="true" />
        <p className="hidden font-display text-[27px] font-medium leading-[1.12] lg:block" aria-hidden="true">{park.name}</p>
        <a href={whatsappLink(buyMessage(park))} target="_blank" rel="noopener noreferrer" onClick={() => setTorn(true)} className="btn btn-ember w-full !px-4">
          <WhatsAppIcon />
          Comprar Agora
          <span className="sr-only">ingresso para {park.name}</span>
        </a>
        <AddToItinerary park={park} className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-ground/35 px-4 text-[15px] font-semibold transition-colors hover:border-ground aria-pressed:border-ground aria-pressed:bg-ground aria-pressed:text-paper" />
      </div>
    </article>
  );
};

export default TicketPass;
