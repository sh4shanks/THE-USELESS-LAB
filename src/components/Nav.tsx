import { FlaskConical, Trophy } from 'lucide-react';
import { useAchievements } from '../lib/achievements';
import { ACHIEVEMENTS } from '../data/achievements';
import { go } from '../lib/router';

const LINKS = [
  { route: 'experiments', label: 'Experiments' },
  { route: 'discover', label: 'Discover' },
  { route: 'achievements', label: 'Achievements' },
];

export default function Nav({ route }: { route: string }) {
  const { unlocked } = useAchievements();
  const link = (r: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    go(r);
  };
  return (
    <header className="sticky z-40 border-b-2 border-ink bg-paper/95 backdrop-blur" style={{ top: 'env(safe-area-inset-top, 0px)' }}>
      <div className="wrap flex flex-wrap items-center gap-x-6 py-2 md:flex-nowrap md:py-3">
        <a href="#" onClick={link('')} className="group flex min-h-11 items-center gap-2 font-display text-lg font-extrabold tracking-tight">
          <span className="grid size-9 place-items-center rounded-xl border-2 border-ink bg-volt transition-transform group-hover:-rotate-12">
            <FlaskConical size={18} strokeWidth={2.4} />
          </span>
          THE USELESS LAB™
        </a>
        <p className="label ml-auto flex items-center gap-2 md:order-last md:ml-0">
          <span className="relative flex size-2.5" aria-hidden>
            <span className="absolute size-full animate-ping rounded-full bg-tang" />
            <span className="relative size-2.5 rounded-full bg-tang" />
          </span>
          <span><span className="sr-only sm:not-sr-only">99.9% </span><span className="max-sm:hidden">unproductive</span></span>
          <span className="sm:hidden" aria-hidden>99.9%</span>
        </p>
        <nav aria-label="Main" className="order-last flex w-full flex-wrap justify-between md:order-none md:ml-auto md:w-auto md:gap-1">
          {LINKS.map((l) => (
            <a
              key={l.route}
              href={`#${l.route}`}
              onClick={link(l.route)}
              aria-current={route === l.route ? 'true' : undefined}
              className="flex min-h-11 items-center gap-1.5 rounded-full px-1.5 text-[0.85rem] font-semibold sm:px-3 sm:text-[0.95rem] hover:bg-volt aria-[current]:bg-ink aria-[current]:text-paper"
            >
              {l.label}
              {l.route === 'achievements' && (
                <span className="flex items-center gap-1 rounded-full bg-cobalt px-2 py-0.5 text-xs text-white tabular-nums">
                  <Trophy size={11} aria-hidden />
                  {unlocked.length}/{ACHIEVEMENTS.length}
                </span>
              )}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
