import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * tailwind-merge taught about our design-system utilities: the `type-*`
 * roles (globals.css @utility) are one conflict group, so
 * `cn("type-section", "type-title")` keeps only `type-title` — a className
 * override always wins over a component's default role.
 */
const twMerge = extendTailwindMerge<"type-role">({
  extend: {
    classGroups: {
      "type-role": [
        {
          type: [
            "display",
            "title",
            "section",
            "stat",
            "label",
            "body",
            "caption",
            "eyebrow",
          ],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
