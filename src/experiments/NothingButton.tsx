import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAchievements } from '../lib/achievements';
import { load, save } from '../lib/storage';

const REPORTS = ['Nothing happened.', 'Still nothing. Excellent consistency.', 'We checked twice. Nothing.', 'A faint absence was detected.', 'That was some of your finest nothing.', 'Nothing, but in a slightly different way.', 'Our sensors are bored.', 'Confirmed: zero things.'];
const MILESTONES: [number, string][] = [
  [10, 'Ten nothings. That is nearly one something, but no.'],
  [25, 'Museums have asked to borrow your nothing.'],
  [50, 'You are now the regional authority on nothing.'],
  [100, 'One hundred. You have built an empire, and it is completely empty.'],
];
const DID_NOT = ['No email was sent', 'No ducks were disturbed', 'The economy did not move', 'No confetti was released', 'Your horoscope stayed the same', 'Not one kettle boiled'];

export default function NothingButton() {
  const { unlock } = useAchievements();
  const [count, setCount] = useState(() => load('nothings', 0));

  const press = () => {
    const n = count + 1;
    setCount(n);
    save('nothings', n);
    if (n >= 10) unlock('nothing');
  };
  const milestone = [...MILESTONES].reverse().find(([at]) => count >= at);

  return (
    <div className="panel grid gap-8 p-6 md:grid-cols-[1.4fr_1fr] md:p-12">
      <div className="flex min-h-[420px] flex-col items-center justify-end">
        <p aria-live="polite" className="display mb-10 flex min-h-24 items-center text-center text-[clamp(1.6rem,4vw,2.6rem)]" data-testid="report">
          {count === 0 ? 'Exhibit A: a button with no function.' : REPORTS[(count - 1) % REPORTS.length]}
        </p>
        <motion.button whileTap={{ y: 8 }} onClick={press} data-cursor="nil" className="relative z-10 h-20 w-48 rounded-[50%] border-2 border-ink bg-paper font-display text-xl font-bold shadow-[0_12px_0_#c9c2ae,0_14px_0_#17150f]">
          Nothing
        </motion.button>
        <div aria-hidden className="mt-3 w-64 max-w-full">
          <div className="h-5 border-2 border-ink bg-card" />
          <div className="mx-4 h-32 border-2 border-t-0 border-ink bg-gradient-to-r from-[#fffcf3] to-[#d9d2bd]" />
        </div>
        <p className="label mt-3">Untitled (Button), mixed media, no purpose</p>
      </div>
      <div className="min-w-0 self-center">
        <p className="label">Verified nothings</p>
        <p className="display text-[clamp(5rem,14vw,9rem)] tabular-nums" data-testid="nothings">{count}</p>
        <p className="min-h-12 text-lg">{milestone ? milestone[1] : 'Press ten times for a certificate of nothing in particular.'}</p>
        <p className="label mt-6">Things that did not happen</p>
        <ul className="mt-2 space-y-1">
          {DID_NOT.slice(0, Math.min(count, DID_NOT.length)).map((d) => <li key={d}>✓ {d}</li>)}
          {count === 0 && <li>The list is waiting patiently.</li>}
        </ul>
        {count >= 10 && (
          <motion.div initial={{ rotate: -8, scale: 0.8 }} animate={{ rotate: -2, scale: 1 }} className="mt-6 rounded-xl border-4 border-double border-ink bg-volt p-4 text-center">
            <p className="label">Certificate of nothing</p>
            <p className="font-display text-xl font-bold">The bearer performed {count} acts of no consequence.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
