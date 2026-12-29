import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Hourglass, X } from 'lucide-react';
import { useAchievements } from '../lib/achievements';
import { go } from '../lib/router';
import { EXPERIMENT_IDS } from '../lib/experiments';
import { pick } from '../lib/random';
import UselessMachine from './UselessMachine';

const openedAt = Date.now();

function Timesheet({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [seconds, setSeconds] = useState(() => Math.floor((Date.now() - openedAt) / 1000));
  useEffect(() => {
    ref.current?.showModal();
    const t = setInterval(() => setSeconds(Math.floor((Date.now() - openedAt) / 1000)), 250);
    return () => clearInterval(t);
  }, []);
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="timesheet-title" className="panel m-auto w-[min(92vw,460px)] p-6 text-ink backdrop:bg-ink/70">
      <div className="flex items-start justify-between gap-4">
        <p className="label">Official timesheet</p>
        <button aria-label="Close timesheet" onClick={() => ref.current?.close()} className="grid size-11 place-items-center rounded-full border-2 border-ink">
          <X size={18} />
        </button>
      </div>
      <h2 id="timesheet-title" className="display mt-2 text-4xl">We respect your honesty.</h2>
      <p className="mt-6 font-display text-7xl font-extrabold tabular-nums text-cobalt">
        {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
      </p>
      <p className="mt-1">wasted here so far, and counting. None of it is billable.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button className="btn btn-tang" onClick={() => { ref.current?.close(); go(pick(EXPERIMENT_IDS)); }}>Waste it properly</button>
        <button className="btn" onClick={() => ref.current?.close()}>Keep loitering</button>
      </div>
    </dialog>
  );
}

const WORDS = ['The', 'internet’s', 'most', 'useless', 'place.'];

export default function Hero() {
  const { unlock } = useAchievements();
  const [timesheet, setTimesheet] = useState(false);
  return (
    <section aria-labelledby="hero-title" className="wrap grid gap-10 pb-16 pt-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:pt-12">
      <div className="min-w-0">
        <p className="label mb-5">Solving problems nobody has.</p>
        <h1 id="hero-title" className="display uppercase text-[clamp(2.7rem,13vw,6.5rem)] lg:text-[clamp(3rem,6.2vw,5.5rem)]">
          {WORDS.map((w, i) => (
            <motion.span key={w} initial={{ y: 40, rotate: 4 }} animate={{ y: 0, rotate: 0 }} transition={{ delay: i * 0.08, type: 'spring', stiffness: 260, damping: 18 }} className="inline-block">
              {w === 'useless' ? <span className="relative inline-block -rotate-2 rounded-2xl bg-volt px-3">{w}</span> : w}
              {i < WORDS.length - 1 && '\u00a0'}
            </motion.span>
          )).flatMap((el, i) => [el, <wbr key={`b${i}`} />])}
        </h1>
        <p className="mt-6 max-w-lg text-lg md:text-xl">We built absolutely nothing useful. And we’re incredibly proud of it.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button className="btn btn-cobalt" data-cursor="go" onClick={() => { unlock('arrived'); go('experiments'); }}>
            ENTER THE LAB <ArrowDown size={18} aria-hidden />
          </button>
          <button className="btn" onClick={() => { unlock('honest'); setTimesheet(true); }}>
            <Hourglass size={18} aria-hidden /> I’M ALREADY WASTING TIME
          </button>
        </div>
      </div>
      <UselessMachine />
      {timesheet && <Timesheet onClose={() => setTimesheet(false)} />}
    </section>
  );
}
