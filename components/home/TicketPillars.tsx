import React from 'react';
import { Heart, ShieldCheck, Zap } from 'lucide-react';
import { asset } from '../../constants';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Parceria Oficial Parksnet',
    text: 'Sua segurança em primeiro lugar com ingressos oficiais e garantia de procedência.',
  },
  {
    icon: Zap,
    title: 'Entrega Imediata',
    text: 'Sem filas! Receba seus vouchers no celular instantaneamente após a compra.',
  },
  {
    icon: Heart,
    title: 'Atendimento com Amor',
    text: 'Somos apaixonados pela Serra Gaúcha e queremos que você também seja.',
  },
];

/** Um ingresso de papel com três canhotos. Ao passar o mouse, o canhoto se destaca. */
const TicketPillars: React.FC = () => (
  <section className="band shell" aria-label="Por que comprar aqui">
    <ul className="ticket">
      {PILLARS.map(({ icon: Icon, title, text }, i) => (
        <li key={title} className="stub sm:max-lg:flex sm:max-lg:items-center sm:max-lg:gap-6">
          <div className="flex h-14 shrink-0 items-center sm:max-lg:w-[210px]">
            {i === 0 ? (
              <img src={asset('logo/parksnet.webp')} alt="Parksnet" width={356} height={68} className="h-9 w-auto" />
            ) : (
              <Icon size={44} strokeWidth={1.6} className="text-ember-dark" aria-hidden="true" />
            )}
          </div>
          <div className="max-sm:mt-8 lg:mt-8">
            <h2 className="text-[clamp(1.6rem,2.3vw,2.05rem)]">{title}</h2>
            <p className="mt-3 text-[17px] text-[#574e45] sm:max-w-[42ch] lg:max-w-[34ch]">{text}</p>
          </div>
        </li>
      ))}
      <li className="stub stub-code" aria-hidden="true">
        <span className="barcode" />
      </li>
    </ul>
  </section>
);

export default TicketPillars;
