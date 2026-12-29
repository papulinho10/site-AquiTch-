import React from 'react';
import { whatsappLink } from '../lib/whatsapp';
import EmberText from './effects/EmberText';
import WhatsAppIcon from './WhatsAppIcon';

interface HelpTicketProps {
  title: string;
  button: string;
  /** Mensagem que já vai escrita no WhatsApp. */
  message: string;
  children: React.ReactNode;
}

/** Contorno de um ingresso em branco, para quem não achou o parque que queria. */
const HelpTicket: React.FC<HelpTicketProps> = ({ title, button, message, children }) => (
  <section className="shell pb-[clamp(76px,10vw,152px)]">
    <div className="blank-ticket grid items-center gap-x-14 gap-y-8 px-6 py-12 sm:px-12 lg:grid-cols-[1.5fr_auto] lg:px-20 lg:py-16">
      <div>
        <EmberText text={title} className="max-w-[22ch] text-[clamp(1.9rem,3.6vw,3.2rem)]" />
        <p className="mt-5 max-w-[62ch] text-lg text-muted">{children}</p>
      </div>
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-ember justify-self-start">
        <WhatsAppIcon />
        {button}
      </a>
    </div>
  </section>
);

export default HelpTicket;
