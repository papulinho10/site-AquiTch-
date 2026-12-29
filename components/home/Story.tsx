import React from 'react';
import { whatsappLink } from '../../lib/whatsapp';
import EmberText from '../effects/EmberText';
import LitText from '../effects/LitText';
import WhatsAppIcon from '../WhatsAppIcon';
import PhotoDeck from './PhotoDeck';

const Story: React.FC = () => (
  <section className="overflow-hidden border-y border-line bg-panel">
    <div className="band shell grid items-center gap-x-20 gap-y-14 lg:grid-cols-[1fr_1.25fr]">
      <PhotoDeck />
      <div>
        <EmberText text="Gramado não cabe numa foto." className="text-[clamp(2.5rem,5.6vw,5rem)]" />
        <LitText
          text="O frio na barriga, o apito do trem, o gosto do vinho. Isso só leva para casa quem vem."
          className="mt-7 max-w-[28ch] font-display text-[clamp(1.5rem,2.4vw,2.2rem)] font-medium leading-[1.3]"
        />
        <a
          href={whatsappLink('Olá, me encantei com o site e quero planejar minha viagem!')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-line mt-9"
        >
          <WhatsAppIcon />
          Planejar minha viagem
        </a>
      </div>
    </div>
  </section>
);

export default Story;
