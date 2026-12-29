import React from 'react';
import { whatsappLink } from '../lib/whatsapp';
import EmberText from './effects/EmberText';
import WhatsAppIcon from './WhatsAppIcon';

/** Contorno de um ingresso em branco, para quem não achou o parque que queria. */
const HelpTicket: React.FC<{ message: string }> = ({ message }) => (
  <section className="shell pb-[var(--band)]">
    <div className="blank-ticket flex flex-col gap-x-14 gap-y-7 px-7 py-9 sm:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-16">
      <div>
        <EmberText text="Procura outro parque?" className="text-[clamp(1.8rem,3vw,2.6rem)]" />
        <p className="mt-3 text-lg text-muted">
          Temos parceria com <strong className="font-semibold text-ink">todos os parques da Serra Gaúcha</strong>.
        </p>
      </div>
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-ember self-start lg:self-auto">
        <WhatsAppIcon />
        Pedir no WhatsApp
      </a>
    </div>
  </section>
);

export default HelpTicket;
