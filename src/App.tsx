import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { AchievementProvider, useAchievements } from './lib/achievements';
import { useRoute } from './lib/router';
import { EXPERIMENT_IDS, isExperiment, type ExperimentId } from './lib/experiments';
import { load, save } from './lib/storage';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import SurpriseButton from './components/SurpriseButton';
import ExperimentShell from './components/ExperimentShell';
import Home from './home/Home';

const VIEWS: Record<ExperimentId, ReturnType<typeof lazy>> = {
  'dont-click': lazy(() => import('./experiments/DontClick')),
  banana: lazy(() => import('./experiments/BananaRotator')),
  loading: lazy(() => import('./experiments/InfiniteLoading')),
  duck: lazy(() => import('./experiments/DuckDetective')),
  fortune: lazy(() => import('./experiments/UselessFortune')),
  nothing: lazy(() => import('./experiments/NothingButton')),
  productivity: lazy(() => import('./experiments/ProductivityDestroyer')),
  nonsense: lazy(() => import('./experiments/RandomNonsense')),
};

function Lab() {
  const route = useRoute();
  const experiment = isExperiment(route) ? route : null;
  const { unlock } = useAchievements();
  const [visit, setVisit] = useState(0);
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const onHash = () => setVisit((v) => v + 1);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Scroll and focus follow navigation, so keyboard and screen reader users land in the right place.
  useEffect(() => {
    const initial = first.current;
    first.current = false;
    if (experiment) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (!initial) main.current?.focus({ preventScroll: true });
      document.title = `${experiment.replace('-', ' ')} · The Useless Lab`;
      return;
    }
    document.title = 'The Useless Lab';
    const frame = requestAnimationFrame(() => {
      const target = route ? document.getElementById(route) : null;
      if (target) {
        target.scrollIntoView();
        target.focus({ preventScroll: true });
      } else if (!initial) window.scrollTo({ top: 0 });
    });
    return () => cancelAnimationFrame(frame);
  }, [route, visit, experiment]);

  useEffect(() => {
    if (!experiment) return;
    const visited = new Set(load<string[]>('visited', []));
    visited.add(experiment);
    save('visited', [...visited]);
    if (EXPERIMENT_IDS.every((id) => visited.has(id))) unlock('tourist');
  }, [experiment, unlock]);

  const View = experiment ? VIEWS[experiment] : null;

  return (
    <>
      <a href="#content" onClick={(e) => { e.preventDefault(); main.current?.focus(); main.current?.scrollIntoView(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <Nav route={route} />
      <main id="content" ref={main} tabIndex={-1} className="outline-none">
        {experiment && View ? (
          <motion.div key={experiment} initial={{ y: 18 }} animate={{ y: 0 }}>
            <ExperimentShell id={experiment}>
              <Suspense fallback={<p className="label py-20 text-center">Warming up the apparatus…</p>}>
                <View />
              </Suspense>
            </ExperimentShell>
          </motion.div>
        ) : (
          <Home />
        )}
      </main>
      <Footer />
      <SurpriseButton current={experiment} />
      <Cursor />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AchievementProvider>
        <Lab />
      </AchievementProvider>
    </MotionConfig>
  );
}
