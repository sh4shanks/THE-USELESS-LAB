import { useState } from 'react';
import { motion } from 'framer-motion';
import { Dices } from 'lucide-react';
import { useAchievements } from '../lib/achievements';
import { EXPERIMENT_IDS, type ExperimentId } from '../lib/experiments';
import { pick } from '../lib/random';
import { go } from '../lib/router';

export default function SurpriseButton({ current }: { current: ExperimentId | null }) {
  const { unlock } = useAchievements();
  const [rolls, setRolls] = useState(0);
  return (
    <button
      data-cursor="roll"
      onClick={() => {
        setRolls((r) => r + 1);
        unlock('surprised');
        go(pick(EXPERIMENT_IDS.filter((id) => id !== current)));
      }}
      className="btn btn-volt fixed z-40 max-sm:!min-h-11 max-sm:!px-3.5 max-sm:text-sm"
      style={{ right: 'calc(env(safe-area-inset-right, 0px) + 16px)', bottom: 'calc(env(safe-area-inset-bottom, 0px) + 18px)' }}
    >
      <motion.span animate={{ rotate: rolls * 360 }} className="inline-flex" aria-hidden>
        <Dices size={20} />
      </motion.span>
      SURPRISE ME
    </button>
  );
}
