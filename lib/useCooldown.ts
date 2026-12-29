import { useCallback, useRef } from "react";

/** Leading-edge debounce for submits: returns false when called again within `ms`. */
export function useCooldown(ms: number) {
  const lastRun = useRef(-Infinity);
  return useCallback(() => {
    const now = performance.now();
    if (now - lastRun.current < ms) return false;
    lastRun.current = now;
    return true;
  }, [ms]);
}
