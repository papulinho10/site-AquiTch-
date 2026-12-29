import React, { useRef } from 'react';
import { MotionValue, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const Word: React.FC<{ progress: MotionValue<number>; from: number; to: number; children: string }> = ({
  progress,
  from,
  to,
  children,
}) => {
  const color = useTransform(progress, [from, (from + to) / 2, to], ['#8f857a', '#f7913d', '#f4efe7']);
  return <motion.span style={{ color }}>{children} </motion.span>;
};

/** Frase que vai acendendo palavra por palavra conforme a página rola. */
const LitText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.5'] });
  const words = text.split(' ');

  return (
    <p ref={ref} className={className}>
      {reduceMotion
        ? text
        : words.map((word, i) => (
            <Word
              key={i}
              progress={scrollYProgress}
              from={i / (words.length + 4)}
              to={(i + 4) / (words.length + 4)}
            >
              {word}
            </Word>
          ))}
    </p>
  );
};

export default LitText;
