import type { KnownOrString, Url } from './common';

/** Known profile platforms — open-ended via `KnownOrString`. */
export type SocialPlatform = KnownOrString<'github' | 'linkedin' | 'instagram'>;

/**
 * A social profile link. Rendered as an icon link with a mandatory
 * accessible label (the current site's icon-only links without labels are
 * an audit finding to fix).
 */
export interface SocialLink {
  /** Stable React/list key — generated when the item is created. */
  id: string;
  /** Platform key — drives the icon. */
  platform: SocialPlatform;
  /** Profile URL, verbatim. */
  url: Url;
  /** Username/handle without URL furniture (e.g. "yash-stack-lab"). */
  handle?: string;
  /** Accessible label for the icon link (e.g. "GitHub profile"). */
  label?: string;
}