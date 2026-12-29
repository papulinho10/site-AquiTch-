import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import EmberText from '../effects/EmberText';

const SWAPS = [
  ['Fila na bilheteria', 'Voucher no celular'],
  ['Preço cheio', 'Ingresso com desconto'],
  ['Roteiro no improviso', 'Roteiro sob medida'],
  ['Cada um por si', 'Suporte até a volta'],
];

/** O jeito de sempre é riscado e, no lugar, sobe o jeito AquiTchê. */
const Swap: React.FC<{ before: string; after: string }> = ({ before, after }) => {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -22% 0px' });

  return (
    <li ref={ref} className={`swap ${seen ? 'is-seen' : ''}`}>
      <span className="sr-only">Em vez de </span>
      <span className="swap-before">
        <s>{before}</s>
      </span>
      <span className="sr-only">: </span>
      <span className="swap-after">
        <span>{after}</span>
      </span>
    </li>
  );
};

const Difference: React.FC = () => (
  <section className="band shell grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.25fr] lg:items-center">
    <div>
      <EmberText text="Férias não combinam com fila." className="title" />
      <p className="mt-5 max-w-[30ch] text-xl text-muted">Com a AquiTchê, você chega com tudo pronto.</p>
    </div>
    <ul>
      {SWAPS.map(([before, after]) => (
        <Swap key={after} before={before} after={after} />
      ))}
    </ul>
  </section>
);

export default Difference;
