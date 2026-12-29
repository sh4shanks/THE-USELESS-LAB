import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useAchievements } from '../lib/achievements';
import { pick, pickOther } from '../lib/random';
import { Duck } from '../components/Art';

const STATUS = [
  'Reticulating absolutely nothing…', 'Asking the hamster to hurry…', 'Downloading more patience…', 'Untangling the internet cable…',
  'Counting to infinity (second lap)…', 'Buffering the buffer…', 'Waking a sleeping server with a small spoon…', 'Converting hopes into pixels…',
  'Polishing the progress bar…', 'Looking for the last 1% under the sofa…', 'Negotiating with a pigeon…', 'Loading the loading screen…',
];

export default function InfiniteLoading() {
  const { unlock } = useAchievements();
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(3);
  const [status, setStatus] = useState(STATUS[0]);
  const [seconds, setSeconds] = useState(0);
  const [log, setLog] = useState<string[]>(['00s  Loading started. Optimism high.']);
  const ticks = useRef(0);

  const note = (line: string) => setLog((l) => [`${String(seconds).padStart(2, '0')}s  ${line}`, ...l].slice(0, 6));

  useEffect(() => {
    const t = setInterval(() => {
      ticks.current += 1;
      // Approaches 99.99 forever, with the occasional betrayal.
      setProgress((p) => (p > 90 && Math.random() < 0.02 ? pick([12, 38, 61]) : p + (99.99 - p) * 0.035));
      if (ticks.current % 5 === 0) setSeconds((s) => s + 1);
      if (ticks.current % 14 === 0) setStatus((s) => pickOther(STATUS, s));
    }, 200);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (seconds >= 30) unlock('patient');
  }, [seconds, unlock]);

  const shown = progress > 99 ? progress.toFixed(3) : Math.floor(progress);

  return (
    <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
      <div className="panel on-dark !bg-cobalt p-6 text-white md:p-10">
        <div className="relative mx-auto size-52" aria-hidden>
          <motion.div className="absolute inset-0 rounded-full border-[10px] border-dashed border-volt" animate={reduced ? {} : { rotate: 360 }} transition={{ duration: 7, repeat: Infinity, ease: 'linear' }} />
          <motion.div className="absolute inset-8" animate={reduced ? {} : { y: [0, -8, 0] }} transition={{ duration: 0.45, repeat: Infinity }}>
            <Duck hat={false} />
          </motion.div>
        </div>
        <p className="display mt-6 text-center text-[clamp(3.5rem,12vw,8rem)] tabular-nums" data-testid="percent">{shown}%</p>
        <div className="mt-4 h-9 overflow-hidden rounded-full border-2 border-ink bg-white" role="progressbar" aria-label="Loading nothing" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.floor(progress)}>
          <motion.div className="hazard h-full" animate={{ width: `${progress}%` }} />
        </div>
        <p className="mt-4 min-h-12 text-center text-lg" aria-live="polite">{status}</p>
        <p className="label text-center tabular-nums">You have been waiting {seconds}s</p>
      </div>
      <div className="panel flex flex-col gap-4 p-6">
        <h2 className="display text-3xl">Help it along</h2>
        <button className="btn btn-volt" onClick={() => { setProgress((p) => Math.min(99.99, p + (99.99 - p) * 0.7)); setStatus('It heard you! It is trying so hard!'); note('You cheered. Huge gains. Temporary.'); }}>
          📣 Cheer it on
        </button>
        <button className="btn" onClick={() => { setProgress(0.5); setStatus('Rebooting. All progress lovingly discarded.'); note('Turned it off and on. Back to zero.'); }}>
          🔌 Turn it off and on again
        </button>
        <button className="btn btn-tang" onClick={() => { setProgress(4); setStatus('Now loading: the cancel button…'); note('Pressed cancel. Cancel is now loading.'); }}>
          ✋ Cancel
        </button>
        <div>
          <p className="label">Incident log</p>
          <ul className="mt-2 space-y-1 font-mono text-sm" data-testid="log">
            {log.map((line, i) => <li key={log.length - i}>{line}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
