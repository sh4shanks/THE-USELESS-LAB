import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useAchievements } from '../lib/achievements';
import { load, save } from '../lib/storage';

const CELLS = 30;
const SHIFT = 15;
const GRADES: [number, string, string][] = [
  [0, 'Alarmingly focused', 'You barely popped anything. Were you working? Please stop that.'],
  [10, 'Mildly distracted', 'A respectable dent in the afternoon.'],
  [30, 'Professionally useless', 'Three emails went unanswered because of you.'],
  [55, 'Catastrophically unproductive', 'A spreadsheet somewhere has started to cry.'],
  [85, 'Economy-level event', 'Economists will study this fifteen seconds for decades.'],
];
const UNITS = (pops: number) => [
  ['Microshrugs generated', (pops * 37).toLocaleString('en')],
  ['Emails not answered', Math.ceil(pops / 9)],
  ['Deadlines gently ignored', Math.floor(pops / 14)],
  ['Seconds you will never invoice', SHIFT],
];

export default function ProductivityDestroyer() {
  const { unlock } = useAchievements();
  const [popped, setPopped] = useState<boolean[]>(() => Array(CELLS).fill(false));
  const [pops, setPops] = useState(0);
  const [phase, setPhase] = useState<'ready' | 'running' | 'done'>('ready');
  const [left, setLeft] = useState(SHIFT);
  const [best, setBest] = useState(() => load('best-pops', 0));
  const grid = useRef<HTMLDivElement>(null);
  const report = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase !== 'running') return;
    const end = Date.now() + SHIFT * 1000;
    const t = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(remaining);
      if (remaining === 0) setPhase('done');
    }, 100);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'done') return;
    if (pops > best) { setBest(pops); save('best-pops', pops); }
    if (pops > 0) unlock('popper');
    report.current?.focus();
  }, [phase, pops, best, unlock]);

  const pop = (i: number) => {
    if (phase === 'done' || popped[i]) return;
    if (phase === 'ready') setPhase('running');
    const next = [...popped];
    next[i] = true;
    setPops((p) => p + 1);
    // A cleared sheet is replaced with a fresh one.
    setPopped(next.every(Boolean) ? Array(CELLS).fill(false) : next);
  };
  const reset = () => { setPopped(Array(CELLS).fill(false)); setPops(0); setLeft(SHIFT); setPhase('ready'); };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const cols = getComputedStyle(grid.current!).gridTemplateColumns.split(' ').length;
    const step = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols } as Record<string, number>)[e.key];
    if (!step) return;
    e.preventDefault();
    (grid.current!.children[(i + step + CELLS) % CELLS] as HTMLElement).focus();
  };
  const grade = [...GRADES].reverse().find(([at]) => pops >= at)!;

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
      <div className="panel !bg-[#9fb0ff] p-4 md:p-7">
        <p className="mb-4 font-semibold">{phase === 'ready' ? 'Pop any bubble to clock in. Arrow keys move, Space pops.' : phase === 'running' ? 'POP! Faster! Nothing depends on it!' : 'Shift over. Step away from the plastic.'}</p>
        <div ref={grid} className="grid grid-cols-5 gap-2 sm:grid-cols-6 sm:gap-3">
          {popped.map((is, i) => (
            <button
              key={i}
              data-cursor="pop"
              aria-label={`Bubble ${i + 1}${is ? ', popped' : ''}`}
              aria-disabled={is || phase === 'done'}
              onPointerDown={(e) => { if (e.button === 0) pop(i); }}
              onClick={(e) => { if (e.detail === 0) pop(i); }}
              onKeyDown={(e) => onKey(e, i)}
              className={`mx-auto aspect-square w-full max-w-20 touch-manipulation select-none rounded-full border-2 border-ink/60 transition-transform ${
                is ? 'scale-90 bg-[#7d91f0] text-xs font-bold shadow-inner' : 'bg-[radial-gradient(circle_at_32%_28%,#fff_0_14%,#e6ebff_30%,#b9c6ff_100%)] shadow-[0_4px_0_#5368c9] active:scale-90'
              }`}
            >
              {is ? 'pop' : ''}
            </button>
          ))}
        </div>
      </div>
      <div className="panel on-dark !bg-ink p-6 text-paper">
        <p className="label">Time left</p>
        <p className="display text-7xl tabular-nums" data-testid="time">{left}s</p>
        <p className="label mt-4">Useless productivity</p>
        <p className="display text-7xl text-volt tabular-nums" data-testid="pops">{pops}</p>
        <p className="label">Personal worst: {best}</p>
        <div ref={report} tabIndex={-1} aria-live="polite" className="mt-5 outline-none">
          {phase === 'done' && (
            <motion.div initial={{ y: 20 }} animate={{ y: 0 }} className="border-t border-paper/30 pt-4" data-testid="report">
              <h2 className="display text-3xl text-tang">{grade[1]}</h2>
              <p className="mt-2">{grade[2]}</p>
              <dl className="mt-3 text-sm">
                {UNITS(pops).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3 border-b border-paper/15 py-1"><dt>{k}</dt><dd className="tabular-nums">{v}</dd></div>
                ))}
              </dl>
            </motion.div>
          )}
        </div>
        {phase !== 'ready' && <button className="btn btn-volt mt-5 w-full" onClick={reset}>{phase === 'done' ? 'Work another shift' : 'Start over'}</button>}
      </div>
    </div>
  );
}
