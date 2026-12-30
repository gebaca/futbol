import { useEffect, useRef } from 'react';

/** Moves the keyboard and screen reader to a named element once the screen has changed. */
export function useFocusAfter<T extends HTMLElement>() {
  const container = useRef<T>(null);
  const next = useRef<string | null>(null);
  useEffect(() => {
    if (!next.current) return;
    const target = container.current?.querySelector<HTMLElement>(`[data-focus="${next.current}"]`);
    next.current = null;
    target?.focus({ preventScroll: true });
  });
  return { container, focusNext: (key: string) => { next.current = key; } };
}
