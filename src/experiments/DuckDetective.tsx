import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useAchievements } from '../lib/achievements';
import { pick, pickOther, randInt, shuffle } from '../lib/random';
import { Duck } from '../components/Art';

const MISSING = ['the last biscuit', 'a left sock', 'the concept of Tuesday', 'one (1) spoon', 'the pond’s dignity', 'a very small hat'];
const DUCKS = ['Inspector Waddles', 'Detective Quackson', 'Sergeant Puddle', 'Agent Mallory Mallard', 'Chief Bill Featherby'];
const PLACES = ['behind the municipal fountain', 'inside a locked bread bin', 'at a silent disco for herons', 'under the third bench', 'in a suspiciously damp library'];
const SUSPECTS = [
  { e: '🐦', n: 'Gary the Pigeon', alibi: '“I was walking in a circle. Ask the circle.”' },
  { e: '🦢', n: 'Lady Honk', alibi: '“I was being beautiful. It takes all day.”' },
  { e: '🐸', n: 'Slippery Tom', alibi: '“I only took what jumped into my mouth.”' },
  { e: '🐿️', n: 'Nutmeg', alibi: '“I bury things. I never remember which things.”' },
  { e: '🐌', n: 'The Courier', alibi: '“I left the scene on Monday. I am still leaving it.”' },
  { e: '🦝', n: 'Rocco', alibi: '“Define ‘stole’. Then define ‘bin’.”' },
  { e: '🐈', n: 'Duchess', alibi: '“I knocked it off something. That is not theft.”' },
];
const CLUES = ['a single crumb, still warm', 'footprints that stop to admire themselves', 'a receipt for 40 tiny umbrellas', 'a feather that is clearly lying', 'a note reading “not me” in triplicate', 'the faint smell of wet toast', 'a kazoo with no fingerprints', 'half a map of a different crime'];

function makeCase(previous?: string) {
  const suspects = shuffle(SUSPECTS).slice(0, 3);
  return {
    no: randInt(100, 999),
    missing: previous ? pickOther(MISSING, previous) : pick(MISSING),
    duck: pick(DUCKS),
    place: pick(PLACES),
    suspects,
    clues: shuffle(CLUES).slice(0, 3),
    guilty: randInt(0, 2),
  };
}

export default function DuckDetective() {
  const { unlock } = useAchievements();
  const [file, setFile] = useState(() => makeCase());
  const [seen, setSeen] = useState<number[]>([]);
  const [accused, setAccused] = useState<number | null>(null);
  const [solved, setSolved] = useState(0);
  const open = () => { setFile(makeCase(file.missing)); setSeen([]); setAccused(null); };

  return (
    <div className="space-y-5">
      <motion.article key={file.no} initial={{ rotate: -2, y: 20 }} animate={{ rotate: 0, y: 0 }} className="panel relative grid gap-6 overflow-hidden !bg-[#f3d99b] p-6 md:grid-cols-[180px_1fr] md:p-8">
        <Duck className="w-36 justify-self-center md:w-full" />
        <div className="min-w-0">
          <p className="label">Case file #{file.no}. Cases closed: {solved}</p>
          <h2 className="display mt-2 text-[clamp(2rem,5vw,3.6rem)]">Who took {file.missing}?</h2>
          <p className="mt-3 max-w-xl text-lg">{file.duck} reports that it vanished {file.place}. The duck is taking this extremely personally.</p>
          <button className="btn mt-5" onClick={open}><Search size={18} aria-hidden /> Generate a new case</button>
        </div>
      </motion.article>

      <div className="panel on-dark !bg-[#9a5b2c] p-5 md:p-8">
        <h2 className="display text-3xl text-white">Evidence board</h2>
        <p className="mt-1 text-white">Pin all three clues, then accuse someone. Or accuse first. We are not a real court.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {file.clues.map((clue, i) => (
            <button key={`${file.no}-${i}`} onClick={() => setSeen((s) => (s.includes(i) ? s : [...s, i]))} data-cursor="look" className={`relative min-h-32 rounded-lg border-2 border-ink p-4 pt-6 text-left text-ink shadow-lg ${seen.includes(i) ? 'bg-card' : 'bg-volt'}`} style={{ rotate: `${(i - 1) * 2}deg` }}>
              <span aria-hidden className="absolute left-1/2 top-1 size-4 -translate-x-1/2 rounded-full border-2 border-ink bg-[#e8321f]" />
              <span className="label block">Clue {i + 1}</span>
              <span className="mt-1 block font-semibold">{seen.includes(i) ? `Found: ${clue}.` : 'Tap to examine'}</span>
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {file.suspects.map((s, i) => (
            <div key={s.n} className="flex flex-col items-center rounded-lg border-2 border-ink bg-card p-4 text-center text-ink">
              <span className="text-6xl" aria-hidden>{s.e}</span>
              <h3 className="mt-2 font-display text-xl font-bold">{s.n}</h3>
              <p className="mb-4 mt-1 flex-1 text-sm">{s.alibi}</p>
              <button className="btn btn-tang" disabled={accused !== null} onClick={() => { setAccused(i); setSolved((n) => n + 1); unlock('detective'); }} aria-label={`Accuse ${s.n}`}>
                Accuse
              </button>
            </div>
          ))}
        </div>
      </div>

      <div aria-live="polite">
        {accused !== null && (
          <motion.div initial={{ scale: 1.6, rotate: -14, opacity: 0 }} animate={{ scale: 1, rotate: -1, opacity: 1 }} className={`panel p-6 text-center md:p-10 ${accused === file.guilty ? '!bg-volt' : ''}`}>
            <p className="display text-[clamp(2.2rem,7vw,5rem)] text-[#b3170f]">{accused === file.guilty ? 'GUILTY!' : 'WRONG BIRD.'}</p>
            <p className="mx-auto mt-3 max-w-xl text-lg">
              {accused === file.guilty
                ? `${file.suspects[accused].n} confesses immediately and asks whether there is any more where that came from.`
                : `${file.suspects[accused].n} is innocent and will be mentioning this at every party. It was ${file.suspects[file.guilty].n}, ${seen.length === 3 ? 'despite your impressively thorough clue work' : `which you might have guessed had you read more than ${seen.length} of 3 clues`}.`}
            </p>
            <button className="btn btn-cobalt mt-6" onClick={open}>Next case</button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
