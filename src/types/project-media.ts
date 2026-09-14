/**
 * Media attached to a project (screenshots, hero, figures) or a
 * certificate scan.
 *
 * `alt` is REQUIRED on every media instance — the design system's
 * accessibility contract (no decorative/empty image alt text).
 */
export interface ProjectMedia {
  /** Imported asset reference or resolved URL. */
  src: string;
  /** Accessible description of what the media depicts. Required. */
  alt: string;
  /** Optional caption rendered under a figure. */
  caption?: string;
  /** Layout treatment hint. Absent → treated as a generic figure. */
  kind?: MediaKind;
  /** Intrinsic dimensions when known — reserved to avoid layout shift (CLS). */
  width?: number;
  height?: number;
}

/** How a media item is consumed by layout. */
export type MediaKind = 'screenshot' | 'hero' | 'certificate' | 'figure';