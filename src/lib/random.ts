export const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export const pick = <T,>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];

/** A random item that is not the one currently showing. */
export const pickOther = <T,>(list: readonly T[], current: T): T => pick(list.filter((x) => x !== current));

export const shuffle = <T,>(list: readonly T[]): T[] => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};
