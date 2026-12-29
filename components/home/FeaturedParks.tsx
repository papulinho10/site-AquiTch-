import React, { useCallback, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MotionValue, motion, useMotionValue, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATEGORY_LABELS, PARKS_DATA } from '../../constants';
import { Ticket } from '../../types';
import EmberText from '../effects/EmberText';
import Gallery from '../Gallery';
import Label from '../Label';

const FEATURED = PARKS_DATA.slice(0, 3);

interface FeaturedCardProps {
  park: Ticket;
  order: number;
  /** Quanto do cartão já foi coberto pelo seguinte, de 0 a 1. */
  covered: MotionValue<number>;
  onFocus: (event: React.FocusEvent) => void;
}

const FeaturedCard: React.FC<FeaturedCardProps> = ({ park, order, covered, onFocus }) => {
  const scale = useTransform(covered, [0, 1], [1, 0.95]);
  const shade = useTransform(covered, [0.1, 1], [0, 0.7]);

  return (
    <div className="stack-slot" style={{ '--i': order } as React.CSSProperties} onFocus={onFocus}>
      <motion.article
        style={{ scale }}
        className="relative grid origin-top overflow-hidden rounded-[28px] border border-line bg-panel shadow-[0_-24px_60px_-20px_rgba(0,0,0,.85)] lg:min-h-[540px] lg:grid-cols-[1.35fr_1fr]"
      >
        <Gallery photos={park.images} name={park.name} className="aspect-[4/3] lg:aspect-auto" />
        <div className="flex flex-col p-6 sm:p-9 lg:p-12">
          <Label>{CATEGORY_LABELS[park.category]}</Label>
          <h3 className="mt-4 text-[clamp(2rem,3.4vw,3.2rem)]">{park.name}</h3>
          <p className="mt-5 text-muted">{park.description}</p>
          <ul className="mb-9 mt-6 flex flex-wrap gap-2">
            {park.features.map((feature) => (
              <li key={feature} className="rounded-full border border-line px-4 py-1.5 text-[15px]">{feature}</li>
            ))}
          </ul>
          <Link to={`/ingressos/${park.slug}`} className="btn btn-ember mt-auto self-start">
            Garanta seu Lugar
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
        <motion.div style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-ground" aria-hidden="true" />
      </motion.article>
    </div>
  );
};

/** Destaques que se empilham como cartas conforme a página rola. */
const FeaturedParks: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const covered = [useMotionValue(0), useMotionValue(0), useMotionValue(0)];
  const { scrollY } = useScroll();

  const measure = useCallback(() => {
    const slots = Array.from(ref.current?.children ?? []);
    slots.slice(0, -1).forEach((slot, i) => {
      const box = slot.getBoundingClientRect();
      const overlap = (box.bottom - slots[i + 1].getBoundingClientRect().top) / box.height;
      covered[i].set(Math.min(Math.max(overlap, 0), 1));
    });
  }, []);
  useEffect(() => scrollY.on('change', measure), [scrollY, measure]);

  // Pelo teclado, o cartão em foco volta para a frente da pilha.
  const bringForward = (event: React.FocusEvent, order: number) => {
    const list = ref.current;
    if (!list || !event.target.matches(':focus-visible')) return;
    const slots = Array.from(list.children) as HTMLElement[];
    const stuckAt = parseFloat(getComputedStyle(slots[order]).top);
    if (Number.isNaN(stuckAt)) return; // telas menores não empilham
    const gap = parseFloat(getComputedStyle(list).rowGap);
    const start = slots.slice(0, order).reduce((sum, slot) => sum + slot.offsetHeight + gap, list.getBoundingClientRect().top + window.scrollY);
    window.scrollTo({ top: start - stuckAt });
  };

  return (
    <section className="shell pb-[clamp(76px,10vw,152px)]">
      <div className="mb-10 grid items-end gap-x-12 gap-y-5 md:mb-14 lg:grid-cols-[1.2fr_1fr]">
        <EmberText text="Destaques da Serra" className="title" />
        <p className="max-w-[52ch] text-lg text-muted">
          Selecionamos as experiências mais incríveis para você. Escolha seu destino e prepare-se para a diversão.
        </p>
      </div>

      <div ref={ref} className="grid gap-6 lg:gap-8">
        {FEATURED.map((park, order) => (
          <FeaturedCard key={park.id} park={park} order={order} covered={covered[order]} onFocus={(event) => bringForward(event, order)} />
        ))}
      </div>

      <Link to="/ingressos" className="text-link mt-12 text-lg">
        Ver todas as atrações disponíveis
        <ArrowRight size={22} aria-hidden="true" />
      </Link>
    </section>
  );
};

export default FeaturedParks;
