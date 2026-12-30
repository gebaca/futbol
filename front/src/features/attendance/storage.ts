import type { z } from 'zod';

export function readStored<T extends z.ZodType>(key: string, schema: T): z.infer<T> | null {
  try {
    const saved = schema.safeParse(JSON.parse(localStorage.getItem(key) ?? 'null'));
    return saved.success ? saved.data : null;
  } catch {
    return null;
  }
}

export function writeStored(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage is blocked or full: carry on without saving.
  }
}
