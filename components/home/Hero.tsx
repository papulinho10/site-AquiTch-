import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT } from '../../constants';
import { whatsappLink } from '../../lib/whatsapp';
import EmberText from '../effects/EmberText';
import WhatsAppIcon from '../WhatsAppIcon';
import CuiaDial from './CuiaDial';

const Hero: React.FC = () => (
  <section className="relative overflow-hidden pt-[var(--header)]">
    <div className="shell grid items-center gap-x-12 gap-y-8 pb-16 pt-6 lg:min-h-[calc(100svh-var(--header))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:pb-10 lg:pt-4">
      <div className="relative z-10">
        <EmberText
          as="h1"
          text={HERO_CONTENT.title}
          unit="letter"
          reactive
          delay={0.25}
          className="text-[clamp(2.65rem,5.5vw,5.35rem)] !leading-[1.03]"
        />
        <p className="mt-6 max-w-[36ch] text-lg text-muted md:text-xl">{HERO_CONTENT.subtitle}</p>
        <div className="mt-7 flex flex-wrap gap-2.5 sm:gap-3 md:mt-8">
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
      <CuiaDial />
    </div>
  </section>
);

export default Hero;
