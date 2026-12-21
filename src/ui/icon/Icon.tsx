import type { CSSProperties } from 'react';
import { ALL_ICONS, type IconName, LEGACY_ICON_NAMES } from './icons';
import styles from './Icon.module.scss';

export interface IconProps {
  /**
   * A name from the bundled set. An unknown name renders nothing — see below.
   *
   * Typed `string` rather than `IconName` on purpose: the commonest real use is data-driven,
   * where the name arrives from a nav table or a CMS field and cannot be a literal. `IconName`
   * is exported for call sites that CAN be checked at compile time.
   */
  name: string;
  /**
   * Width and height in px. 16 is the size icons take inline with body text, in buttons, fields,
   * badges and nav items; 20 is the larger size for a stand-alone control such as a menu button.
   */
  size?: number;
  /**
   * Line weight in px. 2 is the house weight at every size. 3 is for the small ticks drawn inside
   * a filled marker — a checked choice card, a completed stepper dot — where 2 reads as faint.
   */
  strokeWidth?: number;
  className?: string | undefined;
  style?: CSSProperties;
  /**
   * A label makes the icon meaningful to a screen reader (`role="img"`). Leave it off whenever
   * the icon sits beside text that already says the same thing, which is nearly always: a
   * decorative icon that announces itself is noise.
   */
  label?: string;
}

/**
 * An SVG icon in the text colour around it.
 *
 * A thin wrapper over a `lucide-react` glyph looked up by name (see `./icons`). It renders
 * `null` for an unknown name rather than throwing, because a missing icon must never take a page
 * down, and it is `aria-hidden` unless given a `label`. It never shrinks in a flex row, so a long
 * label beside it wraps instead of squeezing the glyph.
 *
 * Pre-rename names (`alert-triangle`, `wand-2`, …) resolve through `LEGACY_ICON_NAMES`, so an
 * upstream rename never reaches a call site.
 *
 */
export function Icon({ name, size = 16, strokeWidth = 2, className, style, label }: IconProps) {
  const Glyph = ALL_ICONS[(LEGACY_ICON_NAMES[name] ?? name) as IconName];
  if (!Glyph) return null;
  return (
    <Glyph
      size={size}
      strokeWidth={strokeWidth}
      className={className ? `${styles.root} ${className}` : styles.root}
      style={style}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    />
  );
}
