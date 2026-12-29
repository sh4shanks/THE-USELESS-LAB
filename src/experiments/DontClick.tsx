import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { useAchievements } from '../lib/achievements';

const STAGES = [
  { say: 'There is one rule here.', button: "DON'T CLICK", bg: '#fffcf3' },
  { say: 'You clicked it. We literally wrote it on the button.', button: "PLEASE DON'T", bg: '#fffcf3' },
  { say: 'Okay. That was a warm-up mistake. No more.', button: 'SERIOUSLY', bg: '#fff6c2' },
  { say: 'The button has started telling its friends about you.', button: 'STOP IT', bg: '#ffe227' },
  { say: 'It is growing. This is a normal stress response.', button: 'I AM GROWING', bg: '#ffe227' },
  { say: 'Sirens have been requisitioned.', button: '🚨 NO 🚨', bg: '#ffb020' },
  { say: 'The button is now attempting to leave.', button: 'CATCH ME NOT', bg: '#ff8a1a' },
  { say: 'It has hired lookalikes. Only one of them is real.', button: 'PICK WISELY', bg: '#ff6a1a' },
  { say: 'You found it. Nobody is happy about this.', button: 'HOW', bg: '#ff5a2a' },
  { say: 'Self-destruct engaged. Cancel it by not clicking. Good luck.', button: 'MAKE IT WORSE', bg: '#e8321f' },
  { say: 'Bargaining: we will give you one (1) imaginary biscuit to stop.', button: 'REFUSE BISCUIT', bg: '#2342d8' },
  { say: 'The button has accepted you. It is small and tired now.', button: 'one more', bg: '#17150f' },
];
const END = STAGES.length;

export default function DontClick() {
  const { unlock } = useAchievements();
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(0);
  const [dodge, setDodge] = useState(0);
  const [count, setCount] = useState(10);
  const [wrong, setWrong] = useState<number[]>([]);
  const [real, setReal] = useState(2);
  const s = STAGES[Math.min(stage, END - 1)];
  const done = stage >= END;
  const dark = stage >= 9;

  useEffect(() => {
    if (stage !== 9) return;
    setCount(10);
    const t = setInterval(() => setCount((c) => (c <= 0 ? 10 : c - 1)), 700);
    return () => clearInterval(t);
  }, [stage]);

  const press = () => {
    const next = stage + 1;
    setStage(next);
    setDodge(0);
    setWrong([]);
    if (next === 7) setReal(Math.floor(Math.random() * 6));
    unlock('rebel');
    if (next >= END) unlock('menace');
  };

  const spots = [[0, 0], [28, -26], [-30, 24], [26, 28]];
  const [dx, dy] = spots[dodge];
  const scale = [1, 1.05, 1.12, 1.22, 1.55, 1.45, 0.9, 1, 1.2, 1.35, 1, 0.55][Math.min(stage, END - 1)];
  const shake = !reduced && stage >= 3 && stage < 11 ? Math.min(9, stage) : 0;

  return (
    <div className={`panel relative flex min-h-[520px] flex-col items-center justify-between gap-6 overflow-hidden p-6 text-center transition-colors duration-500 ${dark ? 'on-dark text-white' : 'text-ink'}`} style={{ backgroundColor: done ? '#fffcf3' : s.bg, color: done ? '#17150f' : undefined }}>
      {stage >= 5 && !done && <div className="hazard absolute inset-x-0 top-0 h-5" aria-hidden />}
      <p className="label mt-3 tabular-nums">Defiance level {Math.min(stage, END)} / {END}</p>
      <p aria-live="assertive" className="display max-w-3xl text-[clamp(1.8rem,5vw,3.6rem)]">
        {done ? 'The button has left the building.' : s.say}
      </p>
      {stage === 9 && <p className="font-mono text-6xl font-bold tabular-nums" aria-hidden>{count}</p>}
      <div className="grid w-full flex-1 place-items-center py-6">
        {done ? (
          <div>
            <p className="mb-6 max-w-sm">It left a note: “I asked you one thing.” The note is signed with a very small frowning face.</p>
            <button className="btn btn-volt" onClick={() => { setStage(0); setDodge(0); }}>
              <RotateCcw size={18} aria-hidden /> Apologise and start over
            </button>
          </div>
        ) : stage === 7 ? (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <motion.button
                key={i}
                animate={reduced ? {} : { rotate: [-3, 3, -3] }}
                transition={{ duration: 0.5 + i * 0.07, repeat: Infinity }}
                onClick={() => (i === real ? press() : setWrong((w) => [...w, i]))}
                disabled={wrong.includes(i)}
                className="btn size-28 !bg-[#c81e10] text-sm text-white sm:size-32"
              >
                {wrong.includes(i) ? 'DECOY' : "DON'T"}
              </motion.button>
            ))}
          </div>
        ) : (
          <motion.div animate={{ x: `${dx * (stage === 6 ? 1 : 0)}%`, y: dy * (stage === 6 ? 2.4 : 0) }} transition={{ type: 'spring', stiffness: 300, damping: 18 }}>
            <motion.div key={stage} animate={shake ? { x: [0, -shake, shake, -shake, shake, 0] } : {}} transition={{ duration: 0.45, repeat: Infinity, repeatDelay: Math.max(0.05, 1.2 - stage * 0.12) }}>
              <motion.button
                data-cursor={stage === 0 ? 'don’t' : 'no'}
                onPointerEnter={(e) => { if (stage === 6 && dodge < 3 && e.pointerType === 'mouse' && !reduced) setDodge(dodge + 1); }}
                onClick={press}
                initial={false}
                animate={{ scale }}
                whileTap={{ scale: scale * 0.92 }}
                className="size-52 rounded-full border-4 border-ink bg-[#e8321f] px-4 font-display text-2xl font-extrabold text-white shadow-[inset_0_-14px_0_rgba(0,0,0,0.25),inset_0_8px_0_rgba(255,255,255,0.3),0_16px_0_#17150f] active:translate-y-2"
              >
                {s.button}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </div>
      {!done && stage > 0 && (
        <button className="btn !text-ink" onClick={() => { setStage(0); setDodge(0); }}>
          Calm everything down
        </button>
      )}
    </div>
  );
}
