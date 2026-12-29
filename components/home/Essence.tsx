import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import { Clock, HeartHandshake, LucideIcon, TicketPercent } from 'lucide-react';
import EmberText from '../effects/EmberText';
import Label from '../Label';

const REASONS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: HeartHandshake,
    title: 'Excelência em Atendimento',
    text: 'Nossa equipe especializada oferece suporte personalizado desde o primeiro contato até o final da sua viagem.',
  },
  {
    icon: TicketPercent,
    title: 'Ingressos com Desconto',
    text: 'Parcerias exclusivas com as principais atrações nos permitem oferecer os melhores preços.',
  },
  {
    icon: Clock,
    title: 'Disponibilidade Total',
    text: 'Atendimento ágil via WhatsApp e flexibilidade para atender suas necessidades específicas.',
  },
];

/** Linha que se enche de laranja com o mouse ou, no celular, ao passar pelo meio da tela. */
const Reason: React.FC<(typeof REASONS)[number]> = ({ icon: Icon, title, text }) => {
  const ref = useRef<HTMLLIElement>(null);
  const middle = useInView(ref, { margin: '-46% 0px -46% 0px' });

  return (
    <li ref={ref} className={`reason ${middle ? 'is-middle' : ''}`}>
      <Icon size={38} strokeWidth={1.5} className="reason-icon" aria-hidden="true" />
      <div>
        <h3 className="text-[clamp(1.6rem,2.7vw,2.4rem)]">{title}</h3>
        <p className="reason-text mt-3 max-w-[52ch]">{text}</p>
      </div>
    </li>
  );
};

const Essence: React.FC = () => (
  <section className="band shell grid gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.2fr]">
    <div className="self-start lg:sticky lg:top-[calc(var(--header)+48px)]">
      <Label>Nossa Essência</Label>
      <EmberText text="Por que escolher a AquiTchê?" className="title mt-5" />
      <p className="mt-7 max-w-[44ch] text-xl font-medium">Na AquiTchê, transformamos sonhos em realidade.</p>
      <p className="mt-4 max-w-[52ch] text-muted">
        Somos especialistas em criar experiências únicas e memoráveis na Serra Gaúcha, conectando você aos melhores destinos e atrações da região com o carinho e a dedicação que você merece.
      </p>
    </div>
    <ul>
      {REASONS.map((reason) => (
        <Reason key={reason.title} {...reason} />
      ))}
    </ul>
  </section>
);

export default Essence;
