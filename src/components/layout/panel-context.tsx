"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { SHELL_BREAKPOINTS } from "@/constants/design-tokens";
import { useBreakpoint } from "@/lib/use-media-query";

/**
 * Context panel plumbing. A page renders <SidePanel> anywhere in its tree;
 * it registers here and the topbar shows its toggle.
 *
 *   wide (xl+)   docked full height at the shell's right edge (portal slot)
 *   below xl     overlay sheet from the right, closed on arrival
 *
 * `defaultOpen` only applies where the panel docks — on smaller screens a
 * panel never opens over content uninvited.
 */

interface PanelRegistration {
  title: string;
  /** Shows a red dot on the topbar toggle while the panel is closed. */
  attention: boolean;
  defaultOpen: boolean;
}

interface PanelContextValue {
  registration: PanelRegistration | null;
  open: boolean;
  docked: boolean;
  slot: HTMLElement | null;
  setSlot: (element: HTMLElement | null) => void;
  register: (registration: PanelRegistration) => void;
  unregister: () => void;
  setOpen: (open: boolean) => void;
}

const PanelContext = createContext<PanelContextValue | null>(null);

export function PanelProvider({ children }: { children: ReactNode }) {
  const docked = useBreakpoint(SHELL_BREAKPOINTS.panelDock);
  const [registration, setRegistration] = useState<PanelRegistration | null>(null);
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  // The user's explicit choice, remembered per layout mode (docked / sheet).
  const [choice, setChoice] = useState<{ open: boolean; docked: boolean } | null>(null);

  const open =
    choice && choice.docked === docked
      ? choice.open
      : Boolean(registration?.defaultOpen) && docked;

  const setOpen = useCallback(
    (next: boolean) => setChoice({ open: next, docked }),
    [docked],
  );

  const register = useCallback((next: PanelRegistration) => setRegistration(next), []);

  const unregister = useCallback(() => {
    setRegistration(null);
    setChoice(null);
  }, []);

  const value = useMemo(
    () => ({ registration, open, docked, slot, setSlot, register, unregister, setOpen }),
    [registration, open, docked, slot, register, unregister, setOpen],
  );

  return <PanelContext.Provider value={value}>{children}</PanelContext.Provider>;
}

export function usePanel(): PanelContextValue {
  const context = useContext(PanelContext);
  if (!context) throw new Error("usePanel must be used inside <PanelProvider>");
  return context;
}

/** The shell's right-edge mount point for a docked panel. */
export function PanelSlot() {
  const { setSlot } = usePanel();
  return <div ref={setSlot} className="hidden shrink-0 xl:flex" />;
}
