import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PARKS_DATA } from '../../constants';
import EmberText from '../effects/EmberText';
import TicketPass from '../tickets/TicketPass';

const FEATURED = PARKS_DATA.slice(0, 3);

/** Três ingressos que saem de um monte e se abrem na mesa. No celular, passam para o lado. */
const FeaturedParks: React.FC = () => {
  const ref = useRef<HTMLUListElement>(null);
  const dealt = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="shell">
      <EmberText text="Três motivos para subir a Serra" className="title" />
      <ul ref={ref} className={`hand no-scrollbar ${dealt ? 'is-dealt' : ''}`}>
        {FEATURED.map((park, i) => (
          <li key={park.id} style={{ '--i': i } as React.CSSProperties}>
            <TicketPass park={park} heading="h3" second="details" />
          </li>
        ))}
      </ul>
      <Link to="/ingressos" className="text-link mt-8 text-lg">
        Ver todas as atrações disponíveis
        <ArrowRight size={22} aria-hidden="true" />
      </Link>
    </section>
  );
};

export default FeaturedParks;
