"use client";

import type { ReactNode } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { STORAGE_KEYS, THEMES } from "@/constants/design-tokens";

/**
 * Global theme. Themes are CSS token sets in globals.css (`:root` = light,
 * `.dark` = dark); this provider only puts the class on <html>, persists the
 * choice and follows the OS when set to "system". Adding a theme = add a token
 * block in globals.css + an entry in THEMES.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      themes={THEMES.filter((theme) => theme !== "system")}
      enableSystem
      disableTransitionOnChange
      storageKey={STORAGE_KEYS.theme}
    >
      {children}
    </NextThemesProvider>
  );
}
