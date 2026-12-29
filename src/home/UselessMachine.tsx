import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useAchievements } from '../lib/achievements';
import { Banana, Cube, Duck, Orb } from '../components/Art';

const QUIPS = ['Flip the switch. Go on.', 'No thank you.', 'We said no.', 'This is my whole job.', 'You again?', 'I have a family of levers.', 'Fine. Still off.', 'Is this what you do all day?'];

/** The hero centrepiece: a machine whose only function is to switch itself off. */
export default function UselessMachine() {
  const { unlock } = useAchievements();
  const reduced = useReducedMotion();
  const [on, setOn] = useState(false);
  const [arm, setArm] = useState(false);
  const [flips, setFlips] = useState(0);
  const timers = useRef<number[]>([]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 80, damping: 18 });
  const y = useSpring(my, { stiffness: 80, damping: 18 });
  const farX = useTransform(x, (v) => v * -0.7);
  const farY = useTransform(y, (v) => v * -0.7);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (reduced || e.pointerType === 'touch') return;
      mx.set((e.clientX / window.innerWidth - 0.5) * 36);
      my.set((e.clientY / window.innerHeight - 0.5) * 36);
    };
    window.addEventListener('pointermove', move);
    return () => {
      window.removeEventListener('pointermove', move);
      timers.current.forEach(clearTimeout);
    };
  }, [mx, my, reduced]);

  const flip = () => {
    if (on) return;
    setOn(true);
    const n = flips + 1;
    setFlips(n);
    if (n >= 5) unlock('switch');
    // It gets impatient: the more you bother it, the faster it reacts.
    const wait = Math.max(180, 900 - n * 110);
    timers.current.push(
      window.setTimeout(() => setArm(true), wait),
      window.setTimeout(() => setOn(false), wait + 260),
      window.setTimeout(() => setArm(false), wait + 520),
    );
  };

  const float = (delay: number) => (reduced ? {} : { animate: { y: [0, -12, 0], rotate: [-4, 4, -4] }, transition: { duration: 5, delay, repeat: Infinity, ease: 'easeInOut' as const } });

  return (
    <div className="on-dark gridpaper relative aspect-[10/11] w-full min-w-0 overflow-hidden rounded-[36px] border-2 border-ink bg-cobalt sm:aspect-square">
      <div className="absolute -right-16 -top-16 size-64 rounded-full bg-tang" aria-hidden />
      <motion.div style={{ x: farX, y: farY }} className="absolute inset-0" aria-hidden>
        <motion.div {...float(0)} className="absolute left-[5%] top-[14%] w-[26%]"><Banana /></motion.div>
        <motion.div {...float(1.4)} className="absolute right-[30%] top-[17%] w-[12%]"><Cube /></motion.div>
        <motion.div {...float(2.2)} className="absolute left-[34%] top-[6%] w-[9%]"><Orb color="#ff6a1a" /></motion.div>
      </motion.div>

      <motion.div style={{ x, y }} className="absolute inset-x-[8%] bottom-[13%] top-[24%]">
        {/* duck supervisor */}
        <motion.div animate={{ rotate: on ? -12 : 0 }} className="absolute right-[4%] top-[2%] w-[36%]" aria-hidden>
          <Duck />
        </motion.div>
        <svg viewBox="0 0 400 300" className="absolute inset-x-0 bottom-0 w-full" aria-hidden>
          <g stroke="#17150f" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
            {/* lid */}
            <path d="M40 128 90 74h220l50 54Z" fill="#fff38a" />
            <ellipse cx="256" cy="103" rx="34" ry="13" fill="#17150f" />
            {/* arm */}
            <motion.g initial={false} animate={{ y: arm ? 0 : 95, x: arm ? -34 : 0, rotate: arm ? -24 : 0 }} transition={{ type: 'spring', stiffness: 500, damping: 28 }} style={{ opacity: arm ? 1 : 0 }}>
              <path d="M262 110 250 40" stroke="#17150f" strokeWidth="30" />
              <path d="M262 110 250 40" stroke="#ff6a1a" strokeWidth="18" />
              <path d="M250 46c-22 6-44-6-40-22 4-14 22-6 30-8 14-8 30 0 28 14-1 9-9 14-18 16Z" fill="#fffcf3" />
            </motion.g>
            <path d="M40 128h320v128c0 8-6 14-14 14H54c-8 0-14-6-14-14Z" fill="#ffe227" />
            <path d="M40 128h320" />
            <circle cx="80" cy="166" r="14" fill={on ? '#ff3b21' : '#7c2a20'} />
            {/* eyes */}
            <circle cx="166" cy="190" r="27" fill="#fff" />
            <circle cx="234" cy="190" r="27" fill="#fff" />
            <motion.g animate={{ x: on ? 9 : 0, y: on ? -9 : 0 }}>
              <circle cx="166" cy="192" r="10" fill="#17150f" stroke="none" />
              <circle cx="234" cy="192" r="10" fill="#17150f" stroke="none" />
            </motion.g>
            <path d={on ? 'M140 156l48 14M260 156l-48 14' : 'M142 158h44M214 158h44'} fill="none" />
            <path d={on ? 'M174 244q26-18 52 0' : 'M174 238h52'} fill="none" />
          </g>
        </svg>
      </motion.div>

      <p className="absolute left-4 top-4 max-w-[60%] rounded-2xl rounded-bl-none border-2 border-ink bg-card px-3 py-2 text-sm font-semibold text-ink" aria-live="polite">
        {QUIPS[flips === 0 ? 0 : ((flips - 1) % (QUIPS.length - 1)) + 1]}
      </p>

      <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-3">
        <button role="switch" aria-checked={on} aria-label="Useless machine power switch" data-cursor="flip" onClick={flip} className="flex h-14 w-28 items-center rounded-full border-2 border-ink bg-card p-1.5 shadow-[0_5px_0_#17150f]">
          <motion.span initial={false} animate={{ x: on ? 56 : 0 }} transition={{ type: 'spring', stiffness: 600, damping: 30 }} className={`block size-10 rounded-full border-2 border-ink ${on ? 'bg-tang' : 'bg-ink'}`} />
        </button>
        <p className="label rounded-full bg-ink px-3 py-1 text-paper tabular-nums">Off again ×{on ? flips - 1 : flips}</p>
      </div>
    </div>
  );
}
