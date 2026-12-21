/**
 * Surface context — published by `Section`, consumed by kit components that
 * need to know whether they sit on a dark surface (e.g. Button, Typography).
 *
 * The portfolio's four surfaces mirror the UI kit's: white, subtle, accent,
 * primary. Only `primary` is dark.
 */
import { createContext, useContext, type ReactNode } from 'react';

export type Surface = 'white' | 'subtle' | 'accent' | 'primary';

const SurfaceContext = createContext<Surface>('white');

/**
 * Declares the surface its children sit on.
 *
 * `Section` does this for you. Reach for it directly only for a dark panel
 * that is not a section — a primary card, a footer strip — so the text inside
 * it knows where it is without every call site passing `inverse` by hand.
 */
export function SurfaceProvider({
  surface,
  children,
}: {
  surface: Surface;
  children: ReactNode;
}) {
  return <SurfaceContext.Provider value={surface}>{children}</SurfaceContext.Provider>;
}

/** The surface the caller is on. `white` when nothing has said otherwise. */
export function useSurface(): Surface {
  return useContext(SurfaceContext);
}

/**
 * Whether text on this surface should be light.
 *
 * One function rather than `surface === 'primary'` repeated in each component:
 * when the brand adds a second dark surface, this is the only place that has
 * to learn about it.
 */
export function useOnDark(): boolean {
  return useSurface() === 'primary';
}
