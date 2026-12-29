import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { PARKS_DATA } from '../../constants';

/** Janelinha com fotos dos parques trocando no meio do título. */
const PhotoPill: React.FC = () => {
  const ref = useRef<HTMLSpanElement>(null);
  const onScreen = useInView(ref);
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(3);

  useEffect(() => {
    if (!onScreen || reduceMotion) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % PARKS_DATA.length), 2200);
    return () => clearInterval(timer);
  }, [onScreen, reduceMotion]);

  return (
    <motion.span
      ref={ref}
      className="photo-pill"
      aria-hidden="true"
      initial={reduceMotion ? false : { width: '0em' }}
      animate={{ width: '1.75em' }}
      transition={{ duration: 0.9, delay: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={PARKS_DATA[index].images[0].mini}
          alt=""
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-40%' }}
          transition={{ duration: 0.7, ease: [0.65, 0, 0.2, 1] }}
        />
      </AnimatePresence>
    </motion.span>
  );
};

export default PhotoPill;
