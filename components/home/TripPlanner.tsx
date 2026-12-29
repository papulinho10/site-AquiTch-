import React, { useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import { PARKS_DATA } from '../../constants';
import { useItinerary } from '../../context/Itinerary';
import { itineraryMessage } from '../../lib/itinerary';
import { whatsappLink } from '../../lib/whatsapp';
import EmberText from '../effects/EmberText';
import WhatsAppIcon from '../WhatsAppIcon';

const Stepper: React.FC<{ label: string; value: number; onChange: (value: number) => void }> = ({ label, value, onChange }) => {
  const button = 'grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:border-ember hover:bg-ember hover:text-ground disabled:pointer-events-none disabled:opacity-35';
  return (
    <div role="group" aria-label={label}>
      <span className="field-label">{label}</span>
      <div className="flex items-center gap-3">
        <button type="button" className={button} onClick={() => onChange(value - 1)} disabled={value === 0} aria-label={`Menos ${label.toLowerCase()}`}>
          <Minus size={18} aria-hidden="true" />
        </button>
        <output className="w-7 text-center font-display text-2xl font-medium leading-none">{value}</output>
        <button type="button" className={button} onClick={() => onChange(value + 1)} disabled={value === 40} aria-label={`Mais ${label.toLowerCase()}`}>
          <Plus size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

const today = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

/** O visitante escolhe parques, pessoas e data, vê a mensagem se formando e envia pelo WhatsApp. */
const TripPlanner: React.FC = () => {
  const { selected, toggle } = useItinerary();
  const [adults, setAdults] = useState(0);
  const [kids, setKids] = useState(0);
  const [date, setDate] = useState('');
  const message = itineraryMessage({ parks: selected, adults, kids, date });

  return (
    <section id="roteiro" className="band shell">
      <div className="grid items-end gap-x-12 gap-y-5 lg:grid-cols-[1.9fr_1fr]">
        <EmberText text="Suas férias merecem ser perfeitas!" className="title" />
        <p className="max-w-[52ch] text-lg text-muted">
          Não deixe para a última hora. Fale com nossa equipe especializada e monte o roteiro dos seus sonhos.
        </p>
      </div>

      <div className="mt-12 grid overflow-hidden rounded-[28px] border border-line bg-panel lg:grid-cols-[1.45fr_1fr]">
        <div className="p-6 sm:p-9 lg:p-11">
          <h3 className="text-[clamp(1.5rem,2.2vw,1.95rem)]">O que você quer conhecer?</h3>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {PARKS_DATA.map((park) => {
              const on = selected.includes(park.id);
              return (
                <li key={park.id}>
                  <button
                    type="button"
                    onClick={() => toggle(park.id)}
                    aria-pressed={on}
                    className={`group relative block aspect-[4/3] w-full overflow-hidden rounded-[18px] text-left transition-shadow duration-300 ${on ? 'shadow-[0_0_0_3px_#f7913d]' : 'shadow-[0_0_0_1px_#38332e]'}`}
                  >
                    <img src={park.images[0].src} alt="" loading="lazy" className={`h-full w-full object-cover transition duration-700 ease-glide group-hover:scale-110 ${on ? 'scale-105' : ''}`} />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <span className="absolute inset-x-3 bottom-2.5 text-[15px] font-semibold leading-tight">{park.name}</span>
                    <span className={`absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full transition duration-300 ${on ? 'bg-ember-light text-ground' : 'bg-ground/70 text-ink'}`} aria-hidden="true">
                      {on ? <Check size={18} strokeWidth={3} /> : <Plus size={18} />}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-9 flex flex-wrap items-start gap-x-5 gap-y-7 sm:gap-x-10">
            <Stepper label="Adultos" value={adults} onChange={setAdults} />
            <Stepper label="Crianças" value={kids} onChange={setKids} />
            <div className="min-w-[200px] flex-1">
              <label htmlFor="roteiro-data" className="field-label">Data da viagem, se já souber</label>
              <input id="roteiro-data" type="date" min={today()} value={date} onChange={(event) => setDate(event.target.value)} className="field h-[48px]" />
            </div>
          </div>
        </div>

        <div className="flex flex-col border-t border-line bg-raised p-6 sm:p-9 lg:border-l lg:border-t-0 lg:p-11">
          <h3 className="text-[clamp(1.5rem,2.2vw,1.95rem)]">Sua mensagem</h3>
          <div className="mt-6 flex-1">
            <p className="bubble" aria-live="polite">{message}</p>
          </div>
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-ember mt-9 w-full">
            <WhatsAppIcon />
            Falar com Especialista Agora
          </a>
        </div>
      </div>
    </section>
  );
};

export default TripPlanner;
