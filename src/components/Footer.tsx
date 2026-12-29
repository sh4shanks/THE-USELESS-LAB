import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="on-dark mt-24 overflow-hidden bg-ink text-paper">
      <div className="hazard h-4" aria-hidden />
      <div className="wrap pb-28 pt-16">
        <p className="display max-w-5xl text-[clamp(2.5rem,8vw,6.5rem)]">
          Congratulations. You achieved <span className="text-volt">absolutely nothing.</span>
        </p>
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-paper/25 pt-6">
          <p className="label max-w-md text-paper/70">THE USELESS LAB™. Solving problems nobody has. No ducks were consulted.</p>
          <button className="btn btn-volt" onClick={() => window.scrollTo({ top: 0 })}>
            <ArrowUp size={18} aria-hidden /> Back to the top, for no reason
          </button>
        </div>
      </div>
    </footer>
  );
}
