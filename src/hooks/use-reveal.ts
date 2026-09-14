import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function useReveal<T extends HTMLElement = HTMLDivElement>(): {
  ref: RefObject<T | null>;
  revealed: boolean;
} {
  const [revealed, setRevealed] = useState(false);
  const ref = useRef<T | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }

    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry || !entry.isIntersecting) return;
        setRevealed(true);
        observer.unobserve(el);
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return { ref, revealed };
}