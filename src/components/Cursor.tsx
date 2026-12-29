import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/** A lab loupe that trails the pointer. Decorative: the real cursor stays, and touch devices skip it. */
export default function Cursor() {
  const reduced = useReducedMotion();
  const [fine] = useState(() => window.matchMedia('(pointer: fine)').matches);
  const [label, setLabel] = useState<string | null>(null);
  const [seen, setSeen] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 450, damping: 32 });
  const sy = useSpring(y, { stiffness: 450, damping: 32 });

  useEffect(() => {
    if (!fine || reduced) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setSeen(true);
      const el = (e.target as Element).closest?.('[data-cursor], a, button');
      setLabel(el ? (el.getAttribute('data-cursor') ?? '') : null);
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [fine, reduced, x, y]);

  if (!fine || reduced || !seen) return null;
  const size = label === null ? 26 : label ? 68 : 46;
  return (
    <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[60]" style={{ x: sx, y: sy }}>
      <motion.div
        animate={{ width: size, height: size }}
        className="label grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white mix-blend-difference text-white"
      >
        {label}
      </motion.div>
    </motion.div>
  );
}
