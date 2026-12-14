"use client";

import { useCallback, useSyncExternalStore } from "react";
import { BREAKPOINTS, type Breakpoint } from "@/constants/design-tokens";


/**
 * Live CSS media-query match. Server render assumes `serverDefault`
 * (desktop-first chrome renders nothing extra on the server either way).
 */
export function useMediaQuery(query: string, serverDefault = false): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => serverDefault,
  );
}

/** True from the given breakpoint up — mirrors Tailwind's `bp:` prefix. */
export function useBreakpoint(breakpoint: Breakpoint): boolean {
  return useMediaQuery(`(min-width: ${BREAKPOINTS[breakpoint]}px)`);
}
