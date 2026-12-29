import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useMotionTemplate, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { asset } from '../../constants';
import { whatsappLink } from '../../lib/whatsapp';
import EmberText from '../effects/EmberText';
import WhatsAppIcon from '../WhatsAppIcon';

/** O pórtico de Gramado de noite: a luz segue o mouse e, no celular, passeia sozinha. */
const LanternCta: React.FC = () => {
  const photo = useRef<HTMLDivElement>(null);
  const onScreen = useInView(photo, { amount: 0.1 });
  const reduceMotion = useReducedMotion();
  const byHand = useRef(false);
  const x = useSpring(52, { stiffness: 46, damping: 16 });
  const y = useSpring(44, { stiffness: 46, damping: 16 });
  const light = useMotionTemplate`radial-gradient(circle var(--reach) at ${x}% ${y}%, #000 0%, rgb(0 0 0 / .9) 45%, transparent 100%)`;

  useEffect(() => {
    if (!onScreen || reduceMotion) return;
    let frame = 0;
    const wander = (time: number) => {
      if (!byHand.current) {
        x.set(52 + Math.sin(time / 2100) * 21);
        y.set(42 + Math.cos(time / 2900) * 9);
      }
      frame = requestAnimationFrame(wander);
    };
    frame = requestAnimationFrame(wander);
    return () => cancelAnimationFrame(frame);
  }, [onScreen, reduceMotion, x, y]);

  const follow = (event: React.PointerEvent) => {
    const box = photo.current?.getBoundingClientRect();
    if (event.pointerType !== 'mouse' || !box) return;
    byHand.current = true;
    x.set(((event.clientX - box.left) / box.width) * 100);
    y.set(((event.clientY - box.top) / box.height) * 100);
  };

  return (
    <section onPointerMove={follow} onPointerLeave={() => (byHand.current = false)} className="lantern">
      <div ref={photo} className="lantern-photo">
        <img src={asset('fotos/portico.webp')} width={1200} height={800} alt="Pórtico de entrada de Gramado" loading="lazy" />
        <motion.img
          src={asset('fotos/portico-aceso.webp')}
          width={1200}
          height={800}
          alt=""
          loading="lazy"
          style={{ maskImage: light, WebkitMaskImage: light }}
        />
      </div>

      <div className="shell lantern-copy">
        <EmberText text="Pronto para viver a magia da Serra Gaúcha?" className="mx-auto max-w-[21ch] text-[clamp(2.3rem,5vw,4.4rem)]" />
        <p className="mx-auto mt-6 max-w-[58ch] text-lg text-ink/90 md:text-xl">
          Descubra parques incríveis, museus fascinantes e experiências gastronômicas inesquecíveis. Não deixe para depois!
        </p>
        <p className="mt-8 flex items-center justify-center gap-3 font-medium text-copper-light">
          <span className="diamond" aria-hidden="true" />
          Oferta por Tempo Limitado
          <span className="diamond" aria-hidden="true" />
        </p>
        <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link to="/ingressos" className="btn btn-ember">
            Explorar Todos os Ingressos
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
          <a href={whatsappLink('Olá, quero aproveitar as ofertas para a Serra Gaúcha!')} target="_blank" rel="noopener noreferrer" className="btn btn-line bg-ground/60">
            <WhatsAppIcon />
            Chamar no WhatsApp
          </a>
        </div>
        <p className="mt-8 text-[15px] text-ink/85">
          <ShieldCheck size={19} className="-mt-1 mr-2 inline text-ember-light" aria-hidden="true" />
          Compra 100% segura e garantida pela Parksnet
        </p>
      </div>
    </section>
  );
};

export default LanternCta;
