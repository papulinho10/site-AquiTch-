import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { PARTNER_PARKS } from '../../constants';

const Names = ({ hidden = false }: { hidden?: boolean }) => (
  <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
    {PARTNER_PARKS.map((name) => (
      <li key={name} className="flex items-center whitespace-nowrap">
        {name}
        <span className="diamond mx-7 !bg-ground md:mx-10" aria-hidden="true" />
      </li>
    ))}
  </ul>
);

/** Faixa laranja com os parques parceiros. Acelera e se inclina com a velocidade da rolagem. */
const ParkMarquee: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useInView(ref);
  const reduceMotion = useReducedMotion();
  const offset = useMotionValue(0); // de 0 a -50% da faixa, que tem os nomes duas vezes
  const { scrollY } = useScroll();
  const speed = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 320 });
  const skewX = useTransform(speed, [-2400, 2400], [9, -9], { clamp: true });
  const x = useTransform(offset, (value) => `${value}%`);

  useAnimationFrame((_, delta) => {
    if (!onScreen || reduceMotion) return;
    const push = Math.min(Math.abs(speed.get()) / 500, 5);
    const next = offset.get() - (delta / 1000) * (1.15 + push);
    offset.set(next <= -50 ? next + 50 : next);
  });

  return (
    <div ref={ref} aria-label="Parques parceiros" role="region" className="relative z-10 overflow-hidden bg-gradient-to-b from-[#f08a33] to-[#dc5b19] py-4 text-ground md:py-5">
      <motion.div style={{ x, skewX }} className="flex w-max font-display text-[26px] font-medium leading-none md:text-[38px]">
        <Names />
        <Names hidden />
      </motion.div>
    </div>
  );
};

export default ParkMarquee;
