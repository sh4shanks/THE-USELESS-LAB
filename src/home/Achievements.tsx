import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, RotateCcw } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { useAchievements } from '../lib/achievements';

const RANKS = ['Suspiciously productive', 'Casual loiterer', 'Dedicated dawdler', 'Senior time waster', 'Grand Master of Nothing'];

export default function Achievements() {
  const { unlocked, reset } = useAchievements();
  const [confirm, setConfirm] = useState(false);
  const share = unlocked.length / ACHIEVEMENTS.length;
  const rank = RANKS[share === 1 ? 4 : Math.min(3, Math.ceil(share * 3.01))];
  return (
    <section id="achievements" tabIndex={-1} aria-labelledby="achievements-title" className="wrap scroll-mt-32 pt-24 outline-none">
      <h2 id="achievements-title" className="display text-[clamp(2.6rem,7vw,5.5rem)]">Achievements</h2>
      <p className="mt-3 max-w-md">Proof that you were here. Saved in this browser, admired by no one.</p>
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-display text-2xl font-bold">Rank: <span className="text-cobalt">{rank}</span></p>
        <p className="label tabular-nums">{unlocked.length} of {ACHIEVEMENTS.length} unlocked</p>
      </div>
      <div className="mt-3 h-6 overflow-hidden rounded-full border-2 border-ink bg-card" role="progressbar" aria-label="Achievements unlocked" aria-valuemin={0} aria-valuemax={ACHIEVEMENTS.length} aria-valuenow={unlocked.length}>
        <motion.div className="h-full bg-tang" initial={false} animate={{ width: `${share * 100}%` }} />
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((a) => {
          const got = unlocked.includes(a.id);
          return (
            <li key={a.id} data-unlocked={got} className={`flex items-center gap-4 rounded-2xl border-2 p-4 ${got ? 'border-ink bg-card shadow-[0_4px_0_#17150f]' : 'border-dashed border-ink/40'}`}>
              <span aria-hidden className={`grid size-14 shrink-0 place-items-center rounded-full border-2 border-ink text-2xl ${got ? 'bg-volt' : ''}`}>
                {got ? a.icon : <Lock size={20} />}
              </span>
              <span className="min-w-0">
                <strong className="block font-display text-lg leading-tight">{a.name}</strong>
                <span className="block text-sm">{a.how}</span>
                <span className="sr-only">{got ? 'Unlocked' : 'Locked'}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 flex min-h-14 flex-wrap items-center gap-3">
        {confirm ? (
          <>
            <p className="font-semibold">Erase all this priceless progress?</p>
            <button className="btn btn-tang" onClick={() => { reset(); setConfirm(false); }}>Yes, erase it</button>
            <button className="btn" onClick={() => setConfirm(false)}>Keep it</button>
          </>
        ) : (
          <button className="btn" onClick={() => setConfirm(true)} disabled={unlocked.length === 0}>
            <RotateCcw size={18} aria-hidden /> Reset progress
          </button>
        )}
      </div>
    </section>
  );
}
