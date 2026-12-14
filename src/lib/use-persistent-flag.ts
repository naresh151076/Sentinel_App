"use client";

import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

/**
 * A boolean user preference persisted in localStorage and shared live
 * across components and tabs. Server render uses `defaultValue`.
 */
export function usePersistentFlag(
  key: string,
  defaultValue: boolean,
): readonly [boolean, (next: boolean) => void] {
  const subscribe = useCallback(
    (onChange: () => void) => {
      listeners.add(onChange);
      const onStorage = (event: StorageEvent) => {
        if (event.key === key) onChange();
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(onChange);
        window.removeEventListener("storage", onStorage);
      };
    },
    [key],
  );

  const value = useSyncExternalStore(
    subscribe,
    () => {
      const stored = window.localStorage.getItem(key);
      return stored === null ? defaultValue : stored === "1";
    },
    () => defaultValue,
  );

  const setValue = useCallback(
    (next: boolean) => {
      window.localStorage.setItem(key, next ? "1" : "0");
      listeners.forEach((listener) => listener());
    },
    [key],
  );

  return [value, setValue] as const;
}
