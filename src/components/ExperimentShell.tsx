import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EXPERIMENTS, type ExperimentId } from '../lib/experiments';
import { go } from '../lib/router';

export default function ExperimentShell({ id, children }: { id: ExperimentId; children: ReactNode }) {
  const index = EXPERIMENTS.findIndex((e) => e.id === id);
  const exp = EXPERIMENTS[index];
  const next = EXPERIMENTS[(index + 1) % EXPERIMENTS.length];
  return (
    <div className="wrap pt-6">
      <button className="btn" onClick={() => go('experiments')}>
        <ArrowLeft size={18} aria-hidden /> All experiments
      </button>
      <div className="mt-8 grid gap-4 md:grid-cols-[1.4fr_1fr] md:items-end">
        <h1 className="display text-[clamp(2.8rem,6.6vw,5.5rem)]">{exp.name}</h1>
        <div>
          <p className="max-w-md text-lg">{exp.blurb}</p>
          <p className="label mt-3 inline-block rounded-full border-2 border-ink bg-volt px-3 py-1">Warning: {exp.warning}</p>
        </div>
      </div>
      <div className="mt-8">{children}</div>
      <div className="mt-8 flex justify-start">
        <button className="btn" onClick={() => go(next.id)}>
          Next: {next.name} <ArrowRight size={18} aria-hidden />
        </button>
      </div>
    </div>
  );
}
