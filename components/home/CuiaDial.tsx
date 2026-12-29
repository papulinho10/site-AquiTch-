import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MotionValue, motion, useInView, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { CATEGORY_LABELS, PARKS_DATA } from '../../constants';
import { Ticket } from '../../types';
import { CuiaBody, CuiaStraw } from '../CuiaArt';
import EmberText from '../effects/EmberText';

const COUNT = PARKS_DATA.length;
const STEP = 360 / COUNT;
const SLOT = 180; // o parque escolhido fica sempre embaixo da cuia (0 = topo, sentido horário)
const mod = (value: number, size: number) => ((value % size) + size) % size;
const parkAt = (rotation: number) => mod(Math.round((rotation - SLOT) / STEP), COUNT);

interface BeadProps {
  park: Ticket;
  order: number;
  rotation: MotionValue<number>;
  active: boolean;
  running: boolean;
  stopped: boolean;
  onPress: () => void;
  onTimeUp: () => void;
}

const Bead: React.FC<BeadProps> = ({ park, order, rotation, active, running, stopped, onPress, onTimeUp }) => {
  const arm = useTransform(rotation, (r) => r - order * STEP);
  const upright = useTransform(arm, (a) => -a);
  const label = !active ? `Mostrar ${park.name}` : stopped ? 'Voltar a trocar sozinho' : 'Pausar a troca automática';

  return (
    <motion.div className="dial-arm" style={{ rotate: arm }}>
      <motion.div className="bead-seat" style={{ rotate: upright }}>
        <button type="button" onClick={onPress} aria-label={label} className={`bead ${active ? 'is-active' : ''}`}>
          <img src={park.cover.photo.mini} alt="" draggable={false} width={240} height={240} />
          {active && (
            <>
              <svg viewBox="0 0 100 100" className="bead-timer" aria-hidden="true">
                <circle cx="50" cy="50" r="47" className="bead-track" />
                <circle
                  cx="50"
                  cy="50"
                  r="47"
                  pathLength={1}
                  className="bead-time"
                  style={{ animationPlayState: running ? 'running' : 'paused' }}
                  onAnimationEnd={onTimeUp}
                />
              </svg>
              <span className="bead-pause" aria-hidden="true">
                {stopped ? <Play size={18} fill="currentColor" /> : <Pause size={18} fill="currentColor" />}
              </span>
            </>
          )}
          <span className="bead-name" aria-hidden="true">{park.name}</span>
        </button>
      </motion.div>
    </motion.div>
  );
};

/**
 * Abertura do site: uma cuia vista de cima, com o anel da logo em volta e a Serra dentro.
 * Gira arrastando, pelas setas, tocando nas fotos ou sozinha.
 */
const CuiaDial: React.FC<{ onTurn: (park: number) => void }> = ({ onTurn }) => {
  const root = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const onScreen = useInView(root, { amount: 0.4 });
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false); // mouse ou foco em cima
  const [stopped, setStopped] = useState(false); // o visitante pausou
  const [dragging, setDragging] = useState(false);
  const [scenes, setScenes] = useState([{ key: 0, park: 0 }]);

  const target = useRef(SLOT);
  const wanted = useRef(0);
  const drag = useRef<{ id: number; x: number; from: number; moved: boolean } | null>(null);
  const swallowClick = useRef(false);
  const rotation = useSpring(SLOT, { stiffness: 64, damping: 15 });
  const lookX = useSpring(0, { stiffness: 60, damping: 18 });
  const lookY = useSpring(0, { stiffness: 60, damping: 18 });
  const shine = useSpring(0, { stiffness: 40, damping: 16 });

  useEffect(() => onTurn(active), [active, onTurn]);

  // A foto nova só entra depois de carregada, então nunca aparece um círculo vazio.
  useEffect(() => {
    wanted.current = active;
    const picture = new Image();
    picture.src = PARKS_DATA[active].cover.photo.src;
    picture
      .decode()
      .catch(() => undefined)
      .then(() => {
        if (wanted.current !== active) return;
        setScenes((list) => {
          const top = list[list.length - 1];
          return top.park === active ? list : [...list.slice(-2), { key: top.key + 1, park: active }];
        });
      });
    const next = new Image();
    next.src = PARKS_DATA[mod(active + 1, COUNT)].cover.photo.src;
  }, [active]);

  const turnTo = useCallback(
    (order: number) => {
      let steps = mod(order - parkAt(target.current), COUNT);
      if (steps > COUNT / 2) steps -= COUNT;
      target.current += steps * STEP;
      if (reduceMotion) rotation.jump(target.current);
      else rotation.set(target.current);
      setActive(order);
    },
    [reduceMotion, rotation],
  );
  const move = (steps: number) => turnTo(mod(active + steps, COUNT));

  const onPointerDown = (event: React.PointerEvent) => {
    if (event.button !== 0) return;
    swallowClick.current = false;
    drag.current = { id: event.pointerId, x: event.clientX, from: rotation.get(), moved: false };
  };
  const onPointerMove = (event: React.PointerEvent) => {
    const box = root.current?.getBoundingClientRect();
    if (!box) return;
    if (event.pointerType === 'mouse' && !reduceMotion) {
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      lookX.set(x * -26);
      lookY.set(y * -26);
      shine.set(x * 70);
    }
    const grip = drag.current;
    if (!grip || grip.id !== event.pointerId) return;
    const distance = event.clientX - grip.x;
    if (!grip.moved) {
      if (Math.abs(distance) < 8) return;
      grip.moved = true;
      root.current?.setPointerCapture(event.pointerId);
      setDragging(true);
    }
    target.current = grip.from - (distance / box.width) * 200;
    rotation.jump(target.current);
    setActive(parkAt(target.current));
  };
  const onPointerEnd = () => {
    const grip = drag.current;
    drag.current = null;
    if (!grip?.moved) return;
    swallowClick.current = true;
    setDragging(false);
    target.current = SLOT + Math.round((target.current - SLOT) / STEP) * STEP;
    rotation.set(target.current);
  };
  const onClickCapture = (event: React.MouseEvent) => {
    if (!swallowClick.current) return;
    swallowClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const park = PARKS_DATA[active];
  const running = onScreen && !held && !stopped && !dragging;

  return (
    <div
      ref={root}
      role="group"
      aria-roledescription="carrossel"
      aria-label="Parques da Serra Gaúcha"
      className={`dial ${dragging ? 'is-dragging' : ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onClickCapture={onClickCapture}
      onDragStart={(event) => event.preventDefault()}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => {
        setHeld(false);
        lookX.set(0);
        lookY.set(0);
        shine.set(0);
      }}
      onFocus={(event) => event.target.matches(':focus-visible') && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="dial-glow" aria-hidden="true" />

      <CuiaBody />

      <motion.div className="dial-rim" style={{ rotate: shine }} aria-hidden="true" />

      <div className="dial-window">
        <motion.div className="dial-view" style={{ x: lookX, y: lookY }}>
          {scenes.map((scene, i) => (
            <motion.img
              key={scene.key}
              src={PARKS_DATA[scene.park].cover.photo.src}
              alt={i === scenes.length - 1 ? PARKS_DATA[scene.park].cover.photo.alt : ''}
              draggable={false}
              style={{ objectPosition: PARKS_DATA[scene.park].cover.focus }}
              initial={scene.key === 0 || reduceMotion ? false : { clipPath: 'circle(0% at 50% 112%)', scale: 1.22 }}
              animate={{ clipPath: 'circle(130% at 50% 112%)', scale: 1 }}
              transition={{ duration: 1.1, ease: [0.65, 0, 0.2, 1] }}
              onAnimationComplete={() => setScenes((list) => list.filter((other) => other.key >= scene.key))}
            />
          ))}
        </motion.div>
        <div className="dial-shade" aria-hidden="true" />
        <Link to={`/ingressos/${park.slug}`} className="dial-caption" draggable={false}>
          <EmberText key={park.id} as="p" text={park.name} className="font-display text-[clamp(1.5rem,2.5vw,2.25rem)] font-medium leading-tight" />
          <span className="mt-2 inline-flex items-center gap-2 text-[15px] font-medium text-copper-light">
            {CATEGORY_LABELS[park.category]}
            <ArrowRight size={18} aria-hidden="true" />
          </span>
        </Link>
      </div>

      <CuiaStraw />

      {PARKS_DATA.map((item, order) => (
        <Bead
          key={item.id}
          park={item}
          order={order}
          rotation={rotation}
          active={order === active}
          running={running}
          stopped={stopped}
          onPress={() => (order === active ? setStopped((value) => !value) : turnTo(order))}
          onTimeUp={() => move(1)}
        />
      ))}

      <button type="button" onClick={() => move(-1)} className="dial-arrow left-[27%]" aria-label="Parque anterior">
        <ChevronLeft size={22} aria-hidden="true" />
      </button>
      <button type="button" onClick={() => move(1)} className="dial-arrow left-[73%]" aria-label="Próximo parque">
        <ChevronRight size={22} aria-hidden="true" />
      </button>
    </div>
  );
};

export default CuiaDial;
