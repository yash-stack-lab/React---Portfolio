import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * `twMerge` tuned for this project's custom Tailwind v4 `--text-*` size tokens.
 *
 * Without this, tailwind-merge classifies any unknown `text-*` class (e.g.
 * `text-display-l`, `text-body-s`) as a *text color*, so a following
 * `text-ink-900` silently drops the size token:
 *
 *   twMerge("font-display text-display-l text-ink-900") → "font-display text-ink-900"
 *
 * Registering the tokens explicitly keeps `font-size` and `text-color` in
 * their own conflict groups.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-xl",
            "display-l",
            "wordmark",
            "display-m",
            "title",
            "body-l",
            "body",
            "body-s",
            "caption",
            "eyebrow",
            "data",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}