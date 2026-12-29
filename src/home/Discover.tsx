import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Copy, ThumbsDown } from 'lucide-react';
import { FACTS } from '../data/facts';
import { useAchievements } from '../lib/achievements';
import { shuffle } from '../lib/random';
import { Orb } from '../components/Art';

export default function Discover() {
  const { unlock } = useAchievements();
  const [order] = useState(() => shuffle(FACTS.map((_, i) => i)));
  const [at, setAt] = useState(0);
  const [doubts, setDoubts] = useState<number[]>([]);
  const [copy, setCopy] = useState<'idle' | 'done' | 'failed'>('idle');
  const index = order[at % order.length];
  const fact = FACTS[index];

  useEffect(() => {
    if (at >= 9) unlock('scholar');
  }, [at, unlock]);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(`${fact} (THE USELESS LAB™)`);
      setCopy('done');
    } catch {
      setCopy('failed');
    }
  };

  return (
    <section id="discover" tabIndex={-1} aria-labelledby="discover-title" className="wrap scroll-mt-32 pt-24 outline-none">
      <div className="relative overflow-hidden rounded-[36px] border-2 border-ink bg-volt p-6 md:p-12">
        <Orb className="pointer-events-none absolute -bottom-10 -right-8 w-40 opacity-90" />
        <div className="relative flex flex-wrap justify-between gap-2">
          <h2 id="discover-title" className="display text-3xl md:text-4xl">Discover things that aren’t true</h2>
          <p className="label self-center tabular-nums">Fact {at % order.length + 1} of {FACTS.length}</p>
        </div>
        <div className="relative mt-8 flex min-h-[15rem] items-center md:min-h-[17rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, x: 60, rotate: 2 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, x: -60, rotate: -2 }}
              transition={{ duration: 0.22 }}
              className="display max-w-4xl text-[clamp(2rem,5vw,4rem)] !leading-[1.02]"
            >
              {fact}
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="relative mt-8 flex flex-wrap gap-4">
          <button className="btn btn-cobalt" data-cursor="more" onClick={() => { setAt(at + 1); setCopy('idle'); }}>
            Another fact <ArrowRight size={18} aria-hidden />
          </button>
          <button className="btn" aria-pressed={doubts.includes(index)} onClick={() => setDoubts((d) => (d.includes(index) ? d.filter((x) => x !== index) : [...d, index]))}>
            <ThumbsDown size={18} aria-hidden /> {doubts.includes(index) ? 'Doubt registered' : 'I doubt this'}
          </button>
          <button className="btn" onClick={share}>
            {copy === 'done' ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
            {copy === 'done' ? 'Copied' : 'Copy fact'}
          </button>
        </div>
        <p className="relative mt-5 max-w-lg text-sm" role="status">
          {copy === 'failed'
            ? 'Your browser refused the clipboard. Select the fact above and copy it by hand, like a pioneer.'
            : doubts.includes(index)
              ? 'Our scientists have read your doubt and filed it under “rude”.'
              : 'All facts are made up in-house and checked by nobody.'}
        </p>
      </div>
    </section>
  );
}
