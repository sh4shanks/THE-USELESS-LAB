/** localStorage can be blocked or empty (private windows); never let that break the lab. */
export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`useless-lab:${key}`);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown): void {
  try {
    localStorage.setItem(`useless-lab:${key}`, JSON.stringify(value));
  } catch {
    /* progress simply lasts for this visit */
  }
}
