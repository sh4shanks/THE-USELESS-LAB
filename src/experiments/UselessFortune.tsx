import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAchievements } from '../lib/achievements';
import { pick, pickOther, randInt } from '../lib/random';

const FORTUNES: Record<string, string[]> = {
  Love: ['Someone will soon think about you, then about soup, mostly soup.', 'A stranger will hold a door for you from an awkwardly long distance.', 'Your soulmate is also reading a fortune instead of doing something.', 'Romance awaits near a vending machine that only takes exact change.', 'You will be loved deeply by a cat for nine seconds.'],
  Career: ['Your next great idea will arrive in the shower and leave with the water.', 'A meeting will be cancelled, and then rescheduled twice as long.', 'You will reply “sounds good” to something that does not.', 'Promotion is near. Not yours. A nearby shrub’s.', 'You will find a pen that works and tell nobody.'],
  Snacks: ['The crisp bag holds more air than you are emotionally ready for.', 'A forgotten chocolate waits in a coat you have not worn since spring.', 'You will open the fridge four times. The contents will not change.', 'Your toast will land butter side sideways.', 'A grape will escape. You will never recover it.'],
  Destiny: ['In seven years, a goose will remember your face.', 'You will walk into a room with great purpose and no memory of it.', 'A great journey begins: to the kitchen.', 'The universe has a plan for you. It is mostly blank with a doodle.', 'You will correctly guess which way the USB goes, once.'],
};
const TOPICS = Object.keys(FORTUNES);
const ICONS: Record<string, string> = { Love: '💘', Career: '💼', Snacks: '🥨', Destiny: '🌌' };

export default function UselessFortune() {
  const { unlock } = useAchievements();
  const [topic, setTopic] = useState('Destiny');
  const [result, setResult] = useState<{ text: string; lucky: string[]; sure: number } | null>(null);
  const [count, setCount] = useState(0);

  const crack = () => {
    const text = result ? pickOther(FORTUNES[topic], result.text) : pick(FORTUNES[topic]);
    setResult({ text, lucky: [String(randInt(2, 98)), 'π-ish', pick(['a damp 7', 'minus teal', 'eleventy', 'Gerald'])], sure: randInt(3, 41) });
    const n = count + 1;
    setCount(n);
    if (n >= 3) unlock('oracle');
  };
  const half = 'M10 110c0-70 60-100 108-62-14 22-14 46 0 68-40 34-108 40-108-6Z';

  return (
    <div className="panel on-dark !bg-ink p-6 text-center text-paper md:p-10">
      <fieldset>
        <legend className="label mx-auto">What troubles you, slightly?</legend>
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          {TOPICS.map((t) => (
            <label key={t} className={`btn has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-volt ${topic === t ? 'btn-volt' : ''}`}>
              <input type="radio" name="topic" className="sr-only" checked={topic === t} onChange={() => { setTopic(t); setResult(null); }} />
              <span aria-hidden>{ICONS[t]}</span> {t}
            </label>
          ))}
        </div>
      </fieldset>

      <button onClick={result ? () => setResult(null) : crack} data-cursor="crack" aria-label={result ? 'Put the cookie back together' : 'Crack the fortune cookie'} className="relative mx-auto mt-8 block h-52 w-full max-w-md rounded-3xl">
        {[-1, 1].map((dir) => (
          <motion.svg key={dir} viewBox="0 0 130 160" aria-hidden className="absolute top-2 h-48 w-40" style={{ left: dir < 0 ? 'calc(50% - 137px)' : 'calc(50% - 23px)' }} initial={false} animate={result ? { x: dir * 46, rotate: dir * 26, y: 12 } : { x: 0, rotate: 0, y: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 14 }}>
            <g transform={dir > 0 ? 'translate(130 0) scale(-1 1)' : undefined}>
              <path d={half} fill={dir < 0 ? '#f5b142' : '#e0922a'} stroke="#7a4a0c" strokeWidth="5" strokeLinejoin="round" />
              <path d="M28 92c6-28 30-46 56-44" fill="none" stroke="#ffe3a8" strokeWidth="7" strokeLinecap="round" />
            </g>
          </motion.svg>
        ))}
      </button>
      <p className="label">{result ? 'Tap the halves to reassemble' : 'Tap the cookie'}</p>

      <div aria-live="polite" className="mt-6 min-h-52">
        {result ? (
          <motion.div key={result.text} initial={{ scaleX: 0.1, rotate: 3 }} animate={{ scaleX: 1, rotate: -1 }} className="mx-auto max-w-2xl rounded-md bg-card px-5 py-6 text-ink">
            <p className="display text-[clamp(1.6rem,4vw,2.8rem)]" data-testid="fortune">{result.text}</p>
            <p className="label mt-4">Lucky numbers: {result.lucky.join(' · ')}</p>
            <p className="label mt-1 text-cobalt">Confidence: {result.sure}%. Margin of error: yes.</p>
          </motion.div>
        ) : (
          <p className="text-paper/70">Your future is in there. It is not very big.</p>
        )}
      </div>
      {result && <button className="btn btn-tang mt-4" onClick={crack}>Another {topic.toLowerCase()} fortune</button>}
      <p className="label mt-5 tabular-nums">Fortunes consumed: {count}</p>
    </div>
  );
}
