import { useEffect, useRef, useState } from 'react';

export function useMediaQuery(query: string): boolean {
  if (typeof query !== 'string') {
    throw new Error('Media query must be a string.');
  }

  const [matches, setMatches] = useState(false);
  const lastValue = useRef(matches);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mql = window.matchMedia(query);

    const update = (e: MediaQueryListEvent | { matches: boolean }) => {
      const m = 'matches' in e ? e.matches : mql.matches;
      if (lastValue.current !== m) {
        lastValue.current = m;
        setMatches(m);
      }
    };

    update({ matches: mql.matches });

    try {
      mql.addEventListener('change', update);
    } catch {
      mql.addListener(update);
    }

    return () => {
      try {
        mql.removeEventListener('change', update);
      } catch {
        mql.removeListener(update);
      }
    };
  }, [query]);

  return matches;
}
