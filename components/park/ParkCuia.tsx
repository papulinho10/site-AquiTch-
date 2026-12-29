import React, { useRef } from 'react';
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useVelocity } from 'framer-motion';
import { Ticket } from '../../types';
import { CuiaBody, CuiaStraw } from '../CuiaArt';

const RADIUS = 428;
const QUARTER = (2 * Math.PI * RADIUS) / 4;

/** A cuia com a foto do parque dentro e os quatro tópicos girando em volta. O texto acelera com a rolagem. */
const ParkCuia: React.FC<{ park: Ticket }> = ({ park }) => {
  const root = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const onScreen = useInView(root);
  const lookX = useSpring(0, { stiffness: 60, damping: 18 });
  const lookY = useSpring(0, { stiffness: 60, damping: 18 });
  const turn = useMotionValue(0);
  const { scrollY } = useScroll();
  const speed = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });

  useAnimationFrame((_, delta) => {
    if (!onScreen || reduceMotion) return;
    turn.set((turn.get() + (delta / 1000) * (6 + Math.min(Math.abs(speed.get()) / 14, 70))) % 360);
  });

  const longest = Math.max(...park.features.map((feature) => feature.length));
  const fontSize = Math.min((QUARTER * 0.84) / (longest * 0.56), 36);
  const { photo, focus } = park.cover;

  return (
    <div
      ref={root}
      className="dial is-still"
      onPointerMove={(event) => {
        const box = root.current?.getBoundingClientRect();
        if (event.pointerType !== 'mouse' || reduceMotion || !box) return;
        lookX.set(((event.clientX - box.left) / box.width - 0.5) * -34);
        lookY.set(((event.clientY - box.top) / box.height - 0.5) * -34);
      }}
      onPointerLeave={() => {
        lookX.set(0);
        lookY.set(0);
      }}
    >
      <div className="dial-glow" aria-hidden="true" />
      <CuiaBody ring={false} />
      <motion.svg viewBox="0 0 1000 1000" className="orbit" style={{ rotate: turn }} aria-hidden="true">
        <defs>
          <path id="orbit-path" d={`M 500 ${500 - RADIUS} a ${RADIUS} ${RADIUS} 0 1 1 -0.1 0`} />
        </defs>
        {park.features.map((feature, i) => (
          <text key={feature} fontSize={fontSize} textAnchor="middle">
            <textPath href="#orbit-path" startOffset={(i + 0.5) * QUARTER}>{feature}</textPath>
          </text>
        ))}
        {park.features.map((feature, i) => (
          <rect key={feature} x="-7" y="-7" width="14" height="14" className="fill-ember" transform={`rotate(${i * 90} 500 500) translate(500 ${488 - RADIUS}) rotate(45)`} />
        ))}
      </motion.svg>
      <div className="dial-rim" aria-hidden="true" />
      <div className="dial-window">
        <motion.div className="dial-view" style={{ x: lookX, y: lookY }}>
          <motion.img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            draggable={false}
            style={{ objectPosition: focus }}
            initial={reduceMotion ? false : { clipPath: 'circle(0% at 50% 112%)', scale: 1.3 }}
            animate={{ clipPath: 'circle(130% at 50% 112%)', scale: 1 }}
            transition={{ duration: 1.4, ease: [0.65, 0, 0.2, 1] }}
          />
        </motion.div>
        <div className="dial-shade !bg-none" aria-hidden="true" />
      </div>
      <CuiaStraw />
    </div>
  );
};

export default ParkCuia;
