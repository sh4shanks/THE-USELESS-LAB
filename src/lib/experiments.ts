export const EXPERIMENT_IDS = ['dont-click', 'banana', 'loading', 'duck', 'fortune', 'nothing', 'productivity', 'nonsense'] as const;
export type ExperimentId = (typeof EXPERIMENT_IDS)[number];

export interface Experiment {
  id: ExperimentId;
  name: string;
  blurb: string;
  warning: string;
  tone: 'volt' | 'cobalt' | 'tang' | 'card' | 'ink';
}

export const EXPERIMENTS: Experiment[] = [
  { id: 'dont-click', name: "Don't click", blurb: 'One button. One simple request. You already know how this ends.', warning: 'Escalates quickly', tone: 'tang' },
  { id: 'banana', name: 'Banana rotator', blurb: 'A banana in three full dimensions. Spin it. Ripen it. Learn nothing.', warning: 'Contains potassium', tone: 'volt' },
  { id: 'loading', name: 'Infinite loading', blurb: 'So close. So very close. It has been close since 2009.', warning: 'Never finishes', tone: 'cobalt' },
  { id: 'duck', name: 'Duck detective', blurb: 'Open a case. Follow the crumbs. Accuse a pigeon.', warning: 'Crumbs are evidence', tone: 'card' },
  { id: 'fortune', name: 'Useless fortune', blurb: 'Crack a cookie and receive a prediction of no consequence.', warning: 'Accurate by accident', tone: 'tang' },
  { id: 'nothing', name: 'Nothing button', blurb: 'It does nothing. We have tested this thoroughly.', warning: 'Does nothing', tone: 'card' },
  { id: 'productivity', name: 'Productivity destroyer', blurb: 'Fifteen seconds of bubble wrap, scored with scientific seriousness.', warning: 'Ruins afternoons', tone: 'ink' },
  { id: 'nonsense', name: 'Random nonsense', blurb: 'Three reels deal you an activity nobody has ever needed to do.', warning: 'Do not attempt at work', tone: 'cobalt' },
];

export const isExperiment = (value: string): value is ExperimentId => (EXPERIMENT_IDS as readonly string[]).includes(value);
