export const ACHIEVEMENTS = [
  { id: 'arrived', icon: '🚪', name: 'You showed up', how: 'Enter the lab.' },
  { id: 'honest', icon: '⏳', name: 'Refreshingly honest', how: 'Admit you are already wasting time.' },
  { id: 'switch', icon: '🔌', name: 'Argued with a machine', how: 'Flip the useless machine five times.' },
  { id: 'rebel', icon: '🚨', name: 'Cannot follow instructions', how: "Press the button you were asked not to." },
  { id: 'menace', icon: '💥', name: 'Button menace', how: "Reach the very end of Don't click." },
  { id: 'spin', icon: '🍌', name: 'Potassium pilot', how: 'Rotate the banana three full turns.' },
  { id: 'patient', icon: '🐌', name: 'Saint of patience', how: 'Watch the loader for 30 seconds.' },
  { id: 'detective', icon: '🦆', name: 'Quack the case', how: 'Accuse a suspect.' },
  { id: 'oracle', icon: '🔮', name: 'Pointlessly informed', how: 'Collect three fortunes.' },
  { id: 'nothing', icon: '⭕', name: 'Much ado', how: 'Do nothing ten times.' },
  { id: 'popper', icon: '🫧', name: 'Deeply unproductive', how: 'Finish a bubble wrap shift.' },
  { id: 'nonsense', icon: '🎰', name: 'Committed to the bit', how: 'Complete a nonsense activity.' },
  { id: 'scholar', icon: '🎓', name: 'Fake scholar', how: 'Read ten facts.' },
  { id: 'surprised', icon: '🎲', name: 'Leaves it to chance', how: 'Use Surprise me.' },
  { id: 'tourist', icon: '🗺️', name: 'Full lab tour', how: 'Visit all eight experiments.' },
] as const;

export type AchievementId = (typeof ACHIEVEMENTS)[number]['id'];
