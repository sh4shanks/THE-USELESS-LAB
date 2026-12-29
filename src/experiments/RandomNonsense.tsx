import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Lock, LockOpen } from 'lucide-react';
import { useAchievements } from '../lib/achievements';
import { pick, pickOther } from '../lib/random';
import { load, save } from '../lib/storage';

const REELS = [
  { title: 'Do this', items: ['Compliment', 'Interview', 'Salute', 'Gently apologise to', 'Narrate the life of', 'Hold a meeting with', 'Write a theme song for', 'Name', 'Bow respectfully to', 'Explain the internet to'] },
  { title: 'To this', items: ['a spoon', 'your left shoe', 'the nearest doorknob', 'a houseplant', 'an empty mug', 'a single grain of rice', 'the TV remote', 'a cushion', 'your own elbow', 'a suspicious chair'] },
  { title: 'Like this', items: ['in a pirate voice', 'while standing on one leg', 'very, very slowly', 'as if it owes you money', 'using only hand gestures', 'like a nature documentary', 'with dramatic pauses', 'wearing an imaginary crown', 'before anyone notices', 'for exactly eight seconds'] },
];

export default function RandomNonsense() {
  const { unlock } = useAchievements();
  const reduced = useReducedMotion();
  const [values, setValues] = useState(() => REELS.map((r) => pick(r.items)));
  const [locked, setLocked] = useState([false, false, false]);
  const [spinning, setSpinning] = useState(false);
  const [done, setDone] = useState(false);
  const [completed, setCompleted] = useState(() => load('missions', 0));
  const timer = useRef(0);
  useEffect(() => () => clearInterval(timer.current), []);

  const roll = () => setValues((v) => v.map((x, i) => (locked[i] ? x : pickOther(REELS[i].items, x))));
  const spin = () => {
    setDone(false);
    if (reduced) return roll();
    setSpinning(true);
    let n = 0;
    timer.current = window.setInterval(() => {
      roll();
      if (++n >= 12) { clearInterval(timer.current); setSpinning(false); }
    }, 90);
  };
  const complete = () => {
    setDone(true);
    setCompleted(completed + 1);
    save('missions', completed + 1);
    unlock('nonsense');
  };
  const allLocked = locked.every(Boolean);

  return (
    <div className="panel on-dark !bg-cobalt p-5 text-white md:p-10">
      <div className="grid gap-4 md:grid-cols-3">
        {REELS.map((reel, i) => (
          <div key={reel.title} className="flex flex-col rounded-3xl border-2 border-ink bg-volt p-3 text-ink">
            <p className="label text-center">{reel.title}</p>
            <div className="my-3 grid min-h-36 flex-1 place-items-center overflow-hidden rounded-2xl border-2 border-ink bg-card p-3 text-center shadow-[inset_0_14px_18px_-14px_#17150f,inset_0_-14px_18px_-14px_#17150f]">
              <motion.p key={values[i]} initial={{ y: -40 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 24 }} className="display text-3xl" data-testid={`reel-${i}`}>
                {values[i]}
              </motion.p>
            </div>
            <button className={`btn ${locked[i] ? 'btn-tang' : ''}`} aria-pressed={locked[i]} disabled={spinning} onClick={() => setLocked(locked.map((l, j) => (j === i ? !l : l)))}>
              {locked[i] ? <Lock size={16} aria-hidden /> : <LockOpen size={16} aria-hidden />} {locked[i] ? 'Held' : 'Hold'}
              <span className="sr-only"> {reel.title} reel</span>
            </button>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button className="btn btn-volt text-lg" data-cursor="spin" onClick={spin} disabled={spinning || allLocked}>🎰 {spinning ? 'Spinning…' : 'Pull the lever'}</button>
        <button className="btn btn-tang text-lg" onClick={complete} disabled={spinning || done}><Check size={20} aria-hidden /> I actually did it</button>
      </div>
      <p aria-live="polite" className="mx-auto mt-6 max-w-2xl text-center text-xl">
        {allLocked && !done ? 'All reels held. This is now your destiny.' : done ? 'Magnificent. Nobody is better off.' : `Your mission: ${values[0].toLowerCase()} ${values[1]} ${values[2]}.`}
      </p>
      <p className="label mt-3 text-center tabular-nums">Missions completed: {completed}</p>
    </div>
  );
}
