import React from 'react';
import { Heart, ShieldCheck, Zap } from 'lucide-react';
import { asset } from '../../constants';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: <img src={asset('logo/parksnet.webp')} alt="Parksnet" width={356} height={68} className="my-[3px] h-[22px] w-auto" />,
    text: 'Parceira oficial',
  },
  { icon: Zap, title: 'Voucher na hora', text: 'Direto no celular' },
  { icon: Heart, title: 'Gente daqui', text: 'Atendimento com amor' },
];

/** Um ingresso de papel com três canhotos. Ao passar o mouse, o canhoto se destaca. */
const TicketPillars: React.FC = () => (
  <section className="shell py-[clamp(48px,5.6vw,84px)]" aria-label="Por que comprar aqui">
    <ul className="ticket">
      {PILLARS.map(({ icon: Icon, title, text }) => (
        <li key={text} className="stub">
          <Icon size={32} strokeWidth={1.7} className="shrink-0 text-ember-dark md:max-lg:hidden" aria-hidden="true" />
          <div>
            <h2 className="text-[clamp(1.35rem,1.7vw,1.55rem)]">{title}</h2>
            <p className="mt-1 text-[15px] leading-snug text-[#574e45] xl:text-[16px]">{text}</p>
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
