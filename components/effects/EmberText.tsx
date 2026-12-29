import React, { useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface EmberTextProps {
  text: string;
  /** span: pedaço de um título maior, que já tem o próprio aria-label. */
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  /** Letra por letra (títulos curtos) ou palavra por palavra (títulos longos). */
  unit?: 'letter' | 'word';
  /** As letras perto do mouse acendem como brasa e vão esfriando. */
  reactive?: boolean;
  /** Atraso da entrada, em segundos. */
  delay?: number;
}

const REACH = 190; // distância, em px, em que o mouse esquenta uma letra

/** Texto que sobe em brasa e esfria até a cor normal quando aparece na tela. */
const EmberText: React.FC<EmberTextProps> = ({
  text,
  as: Tag = 'h2',
  className = '',
  unit = 'word',
  reactive = false,
  delay = 0,
}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const visible = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const title = ref.current;
    if (!title || !reactive || reduceMotion || !visible) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const parts = Array.from(title.querySelectorAll<HTMLElement>('.ember-part'));
    const heat = new Array(parts.length).fill(0);
    let centers: { x: number; y: number }[] = [];
    let frame = 0;
    let pointer = { x: -9999, y: -9999 };

    const measure = () => {
      const box = title.getBoundingClientRect();
      centers = parts.map((part) => {
        const b = part.getBoundingClientRect();
        return { x: b.left + b.width / 2 - box.left, y: b.top + b.height / 2 - box.top };
      });
    };
    const paint = () => {
      frame = 0;
      const box = title.getBoundingClientRect();
      parts.forEach((part, i) => {
        const distance = Math.hypot(pointer.x - box.left - centers[i].x, pointer.y - box.top - centers[i].y);
        const next = Math.max(0, 1 - distance / REACH);
        if (Math.abs(next - heat[i]) < 0.02) return;
        part.style.setProperty('--cool', next > heat[i] ? '.12s' : '1.2s');
        part.style.setProperty('--heat', next.toFixed(2));
        heat[i] = next;
      });
    };
    const onMove = (event: PointerEvent) => {
      if (!centers.length) return;
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(paint);
    };

    // Só passa a reagir depois que a entrada terminou.
    const ready = window.setTimeout(() => {
      title.classList.add('is-live');
      measure();
    }, delay * 1000 + parts.length * 24 + 1100);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(ready);
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', measure);
    };
  }, [reactive, reduceMotion, visible, delay, text]);

  let order = 0;
  const words = text.split(' ');
  return (
    <Tag
      ref={ref}
      {...(Tag === 'span' ? { 'aria-hidden': true } : Tag === 'p' ? {} : { 'aria-label': text })}
      className={`ember ${visible ? 'is-on' : ''} ${className}`}
      style={{ '--delay': `${delay}s`, '--gap': unit === 'letter' ? '24ms' : '70ms' } as React.CSSProperties}
    >
      {Tag === 'p' && <span className="sr-only">{text}</span>}
      {words.map((word, w) => (
        <React.Fragment key={w}>
          <span className="ember-word" aria-hidden="true">
            {(unit === 'letter' ? Array.from(word) : [word]).map((part, i) => (
              <span key={i} className="ember-part" style={{ '--i': order++ } as React.CSSProperties}>
                {part}
              </span>
            ))}
          </span>
          {w < words.length - 1 && ' '}
        </React.Fragment>
      ))}
    </Tag>
  );
};

export default EmberText;
