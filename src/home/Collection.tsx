import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EXPERIMENTS, type ExperimentId } from '../lib/experiments';
import { go } from '../lib/router';
import { load } from '../lib/storage';
import { CardArt } from '../components/Art';

const TONES = {
  volt: 'bg-volt text-ink',
  cobalt: 'bg-cobalt text-white on-dark',
  tang: 'bg-tang text-ink',
  card: 'bg-card text-ink',
  ink: 'bg-ink text-paper on-dark',
};

/* 12-column editorial grid: rows add up to 12 on large screens. */
const SPANS: Record<ExperimentId, string> = {
  'dont-click': 'lg:col-span-7',
  banana: 'lg:col-span-5',
  loading: 'lg:col-span-4',
  duck: 'lg:col-span-4',
  fortune: 'lg:col-span-4',
  nothing: 'lg:col-span-5',
  productivity: 'lg:col-span-7',
  nonsense: 'sm:col-span-2 lg:col-span-12',
};

export default function Collection() {
  const visited = new Set(load<string[]>('visited', []));
  return (
    <section id="experiments" tabIndex={-1} aria-labelledby="experiments-title" className="wrap scroll-mt-32 pt-8 outline-none">
      <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-ink pt-6">
        <h2 id="experiments-title" className="display text-[clamp(2.6rem,7vw,5.5rem)]">The experiments</h2>
        <p className="max-w-xs">Eight studies with no hypothesis, no funding and no conclusion.</p>
      </div>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
        {EXPERIMENTS.map((e, i) => (
          <li key={e.id} className={SPANS[e.id]}>
            <motion.a
              href={`#${e.id}`}
              onClick={(ev) => { ev.preventDefault(); go(e.id); }}
              data-cursor="open"
              initial="rest"
              whileHover="hover"
              whileFocus="hover"
              variants={{ rest: { y: 0, rotate: 0 }, hover: { y: -8, rotate: i % 2 ? 0.8 : -0.8 } }}
              className={`relative flex h-full min-h-[360px] flex-col overflow-hidden rounded-[28px] border-2 border-ink p-6 ${TONES[e.tone]}`}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="label rounded-full border border-current px-3 py-1">{e.warning}</span>
                <span className="label">{visited.has(e.id) ? 'Visited ✓' : 'Untested'}</span>
              </span>
              <span className="grid flex-1 place-items-center py-4">
                <motion.span variants={{ rest: { scale: 1, rotate: 0 }, hover: { scale: 1.12, rotate: i % 2 ? -7 : 7 } }} className="block w-40">
                  <CardArt id={e.id} className="w-full drop-shadow-[0_10px_0_rgba(23,21,15,0.18)]" />
                </motion.span>
              </span>
              <span className="flex items-end justify-between gap-4">
                <span className="min-w-0">
                  <span className="display block text-4xl">{e.name}</span>
                  <span className="mt-2 block max-w-md">{e.blurb}</span>
                </span>
                <span className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-ink bg-card text-ink" aria-hidden>
                  <ArrowUpRight />
                </span>
              </span>
            </motion.a>
          </li>
        ))}
      </ul>
    </section>
  );
}
