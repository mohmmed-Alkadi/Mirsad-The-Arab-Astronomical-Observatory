import { useEffect, useState } from "react";

/**
 * False during server render and the first client paint, true afterwards.
 * Anything that reads the wall clock or browser storage must wait for this,
 * otherwise the SSR HTML and the client markup disagree.
 */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
