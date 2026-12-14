"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/**
 * Breadcrumbs exist only below first-level pages. A second-level page
 * (e.g. a single request) renders <TrailTitle title="…" />; the topbar then
 * shows "Parent section / title". First-level pages render nothing.
 */
interface TrailContextValue {
  title: string | null;
  setTitle: (title: string | null) => void;
}

const TrailContext = createContext<TrailContextValue | null>(null);

export function TrailProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState<string | null>(null);
  const value = useMemo(() => ({ title, setTitle }), [title]);
  return <TrailContext.Provider value={value}>{children}</TrailContext.Provider>;
}

export function useTrail(): TrailContextValue {
  const context = useContext(TrailContext);
  if (!context) throw new Error("useTrail must be used inside <TrailProvider>");
  return context;
}

/** Declare the current page's crumb (second-level pages only). */
export function TrailTitle({ title }: { title: string }) {
  const { setTitle } = useTrail();
  useEffect(() => {
    setTitle(title);
    return () => setTitle(null);
  }, [setTitle, title]);
  return null;
}
