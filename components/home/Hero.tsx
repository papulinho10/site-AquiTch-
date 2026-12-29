import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT, PARKS_DATA } from '../../constants';
import { whatsappLink } from '../../lib/whatsapp';
import EmberText from '../effects/EmberText';
import WhatsAppIcon from '../WhatsAppIcon';
import CuiaDial from './CuiaDial';

/** A pergunta do título é respondida pela roda: a cada parque, um convite novo. */
const Hero: React.FC = () => {
  const [shown, setShown] = useState(0);

  return (
    <section className="relative overflow-hidden pt-[var(--header)]">
      <div className="shell grid items-center gap-x-12 gap-y-8 pb-16 pt-6 lg:min-h-[calc(100svh-var(--header))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:pb-10 lg:pt-4">
        <div className="relative z-10">
          <EmberText
            as="h1"
            text={HERO_CONTENT.title}
            unit="letter"
            reactive
            delay={0.25}
            className="text-[min((100vw_-_40px)/8.9,clamp(2.85rem,6.3vw,6.1rem))] !leading-[1.01]"
          />
          <EmberText
            key={shown}
            as="p"
            text={PARKS_DATA[shown].hook}
            className="mt-5 min-h-[2.6em] max-w-[21ch] font-display text-[clamp(1.4rem,2.1vw,1.95rem)] font-medium !leading-[1.3] text-copper-light md:mt-7"
          />
          <div className="mt-6 flex flex-wrap gap-2.5 sm:gap-3 md:mt-8">
            <Link to="/ingressos" className="btn btn-ember max-sm:gap-2 max-sm:px-[18px]">
              {HERO_CONTENT.cta}
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink('Olá, me encantei com o site e quero planejar minha viagem!')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line max-sm:gap-2 max-sm:px-[18px]"
            >
              <WhatsAppIcon />
              <span><span className="max-sm:sr-only">Chamar no </span>WhatsApp</span>
            </a>
          </div>
        </div>
        <CuiaDial onTurn={setShown} />
      </div>
    </section>
  );
};

export default Hero;
