const PREFIX = 'clock-puzzles:'

/** Parsed JSON from localStorage, or null when missing or unreadable. */
export function loadJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw === null ? null : JSON.parse(raw)
  } catch {
    return null
  }
}

export function saveJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // Storage full or blocked (private mode): progress is simply not kept.
  }
}
