import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementId } from '../data/achievements';
import { load, save } from './storage';

interface Store {
  unlocked: AchievementId[];
  unlock: (id: AchievementId) => void;
  reset: () => void;
}

const Ctx = createContext<Store | null>(null);

export function AchievementProvider({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState<AchievementId[]>(() => {
    const known = new Set<string>(ACHIEVEMENTS.map((a) => a.id));
    const saved = load<unknown>('achievements', []);
    return Array.isArray(saved) ? (saved.filter((id) => known.has(id)) as AchievementId[]) : [];
  });
  const [toasts, setToasts] = useState<AchievementId[]>([]);
  const have = useRef(new Set(unlocked));

  useEffect(() => save('achievements', unlocked), [unlocked]);

  const unlock = useCallback((id: AchievementId) => {
    if (have.current.has(id)) return;
    have.current.add(id);
    setUnlocked((list) => [...list, id]);
    setToasts((list) => [...list, id]);
  }, []);

  const reset = useCallback(() => {
    have.current.clear();
    setUnlocked([]);
    setToasts([]);
    save('visited', []);
  }, []);

  const current = toasts[0];
  const dismiss = useCallback(() => setToasts((list) => list.slice(1)), []);
  useEffect(() => {
    if (!current) return;
    const timer = setTimeout(dismiss, 3200);
    return () => clearTimeout(timer);
  }, [current, dismiss]);

  const value = useMemo(() => ({ unlocked, unlock, reset }), [unlocked, unlock, reset]);
  const toast = ACHIEVEMENTS.find((a) => a.id === current);

  return (
    <Ctx.Provider value={value}>
      {children}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 z-50 flex justify-center px-4" style={{ top: 'calc(env(safe-area-inset-top, 0px) + 76px)' }}>
        <AnimatePresence mode="wait">
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ y: -30, opacity: 0, rotate: -3 }}
              animate={{ y: 0, opacity: 1, rotate: -1 }}
              exit={{ y: -20, opacity: 0 }}
              className="pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl border-2 border-ink bg-volt py-2 pl-4 pr-2 shadow-[0_6px_0_#17150f]"
            >
              <span className="text-3xl" aria-hidden>{toast.icon}</span>
              <span>
                <span className="label block">Achievement unlocked</span>
                <strong className="font-display text-lg leading-tight">{toast.name}</strong>
              </span>
              <button onClick={dismiss} aria-label="Dismiss notification" className="grid size-10 shrink-0 place-items-center rounded-full">
                <X size={18} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  );
}

export function useAchievements() {
  const store = useContext(Ctx);
  if (!store) throw new Error('useAchievements needs AchievementProvider');
  return store;
}
