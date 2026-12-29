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
      <section className="shell pb-[clamp(56px,6vw,88px)] pt-[calc(var(--header)+clamp(32px,4vw,56px))]">
        <Label>Ingressos</Label>
        <h1 aria-label="Por onde você começa?" className="mt-4 text-[clamp(2.5rem,5.4vw,4.9rem)]">
          <EmberText as="span" text="Por onde" unit="letter" reactive /> <PhotoPill />{' '}
          <EmberText as="span" text="você começa?" unit="letter" reactive delay={0.3} />
        </h1>

        <div className="mt-8 flex flex-col gap-x-6 gap-y-5 lg:flex-row-reverse lg:items-center lg:justify-between">
          <p className="shrink-0 text-[16.5px] text-muted">Compre no WhatsApp. Receba no celular.</p>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filtrar por tipo de passeio">
            {FILTERS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                aria-pressed={filter === option}
                className="relative min-h-[44px] shrink-0 rounded-full border border-line px-5 text-[15.5px] font-semibold transition-colors duration-300 hover:border-copper-light aria-pressed:border-transparent aria-pressed:text-ground"
              >
                {filter === option && <motion.span layoutId="filter" className="absolute -inset-px rounded-full bg-ember-light" transition={{ type: 'spring', stiffness: 320, damping: 32 }} />}
                <span className="relative">{option === 'all' ? 'Todos' : CATEGORY_LABELS[option]}</span>
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          <AnimatePresence mode="popLayout">
            {parks.map((park, i) => (
              <motion.li
                key={park.id}
                layout="position"
                initial={{ opacity: 0, y: 46, rotate: i % 2 ? 2.5 : -2.5 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.2, 0.8, 0.2, 1], layout: { duration: 0.5, delay: 0, ease: [0.2, 0.8, 0.2, 1] } }}
              >
                <TicketPass park={park} eager={i < 3} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </section>

      <HelpTicket message="Olá, estou procurando um parque que não achei no site, pode me ajudar?" />
    </>
  );
};

export default Tickets;
