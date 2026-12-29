import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import EmberText from '../components/effects/EmberText';
import HelpTicket from '../components/HelpTicket';
import Label from '../components/Label';
import PhotoPill from '../components/tickets/PhotoPill';
import TicketPass from '../components/tickets/TicketPass';
import { CATEGORY_LABELS, PARKS_DATA } from '../constants';
import { Category } from '../types';

type Filter = Category | 'all';
const FILTERS: Filter[] = ['all', ...new Set(PARKS_DATA.map((park) => park.category))];

const Tickets: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const parks = PARKS_DATA.filter((park) => filter === 'all' || park.category === filter);

  return (
    <>
      <section className="shell pb-[clamp(76px,10vw,152px)] pt-[calc(var(--header)+clamp(40px,6vw,88px))]">
        <Label>Aventuras Inesquecíveis</Label>
        <h1 aria-label="Ingressos para Parques" className="mt-5 text-[clamp(2.65rem,6.6vw,6.2rem)]">
          <EmberText as="span" text="Ingressos para" unit="letter" reactive /> <PhotoPill />{' '}
          <EmberText as="span" text="Parques" unit="letter" reactive delay={0.45} />
        </h1>
        <p className="mt-7 max-w-[62ch] text-lg text-muted md:text-xl">
          Explore as melhores atrações da Serra Gaúcha. Navegue pelas fotos, escolha sua aventura e garanta sua diversão com a segurança da AquiTchê Turismo.
        </p>

        <div className="no-scrollbar -mx-5 mt-10 flex gap-2.5 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filtrar por tipo de passeio">
          {FILTERS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              aria-pressed={filter === option}
              className="relative min-h-[48px] shrink-0 rounded-full border border-line px-6 text-[16px] font-semibold transition-colors duration-300 hover:border-copper-light aria-pressed:border-transparent aria-pressed:text-ground"
            >
              {filter === option && <motion.span layoutId="filter" className="absolute -inset-px rounded-full bg-ember-light" transition={{ type: 'spring', stiffness: 320, damping: 32 }} />}
              <span className="relative">{option === 'all' ? 'Todos' : CATEGORY_LABELS[option]}</span>
            </button>
          ))}
        </div>

        <ul className="mt-10 grid gap-8 lg:gap-10" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            {parks.map((park, i) => (
              <motion.li
                key={park.id}
                layout="position"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <TicketPass park={park} eager={i === 0} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </section>

      <HelpTicket
        title="Não encontrou o parque que procurava?"
        button="Falar com Consultor Agora"
        message="Olá, estou procurando um parque que não achei no site, pode me ajudar?"
      >
        Temos parceria com <strong className="font-semibold text-ink">TODOS os parques da Serra Gaúcha</strong> (Snowland, Acquamotion, Vila da Mônica, NBA Park e muito mais!). Se a atração que você deseja não está listada, fale conosco agora!
      </HelpTicket>
    </>
  );
};

export default Tickets;
