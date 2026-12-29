import { COMPANY_INFO } from '../constants';
import { Ticket } from '../types';

/** Link que abre a conversa no WhatsApp da AquiTchê com a mensagem pronta. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(message)}`;

/** Mensagem dos botões "Comprar Agora". */
export const buyMessage = (park: Ticket) => `Olá, gostaria de comprar ingressos para o *${park.name}*!`;
