import React from 'react';
import { useLocation } from 'react-router-dom';
import { useItinerary } from '../context/Itinerary';
import { whatsappLink } from '../lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

const FloatingWhatsApp: React.FC = () => {
  const { pathname } = useLocation();
  const { selected } = useItinerary();
  // Com a barra do roteiro na tela, o botão do WhatsApp já está nela.
  if (pathname.startsWith('/ingressos') && selected.length > 0) return null;

  return (
    <aside aria-label="Atendimento">
      <a
        href={whatsappLink('Olá, vim pelo site da AquiTchê e gostaria de saber mais sobre os ingressos!')}
        target="_blank"
        rel="noopener noreferrer"
        className="float-whats fixed bottom-5 right-5 z-40 grid h-[60px] w-[60px] place-items-center rounded-full bg-whats text-[#06250f] shadow-[0_14px_30px_-8px_rgba(0,0,0,.8)] transition-transform duration-300 ease-glide hover:scale-110 md:bottom-7 md:right-7"
        aria-label="Fale conosco no WhatsApp"
      >
        <WhatsAppIcon size={32} />
      </a>
    </aside>
  );
};

export default FloatingWhatsApp;
