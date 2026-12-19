import type { ElementType, HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/cn';
import { useOnDark } from '@/lib/surface';
import styles from './Typography.module.scss';

/**
 * The type roles. All but one are the brand's, named as the design system names them: a fragment
 * that says `class="ds-h2"` becomes `type="h2"` with nothing to look up in between.
 *
 * `lead` and `body-1` are the same size — the brand's standfirst and its largest body role are one
 * thing — and both are here so a caller writes what they mean rather than what it measures.
 *
 * `caption` is the one role the brand sheet does not name: 12px fine print for UI chrome — a
 * record's ID under its title, a timestamp in a history list, a meter's end labels. The brand's
 * modules set that size themselves wherever they need it; this gives it one definition.
 */
export type TypographyRole =
  | 'display-1'
  | 'display-2'
  | 'display-3'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'subhead-1'
  | 'subhead-2'
  | 'subhead-3'
  | 'lead'
  | 'body-1'
  | 'body-2'
  | 'body-3'
  | 'small'
  | 'caption'
  | 'label'
  | 'label-upper'
  | 'eyebrow'
  | 'number'
  | 'nav';

/* `string | undefined` because the generated CSS-module types say so — a class the sheet does not
   define comes back undefined, and `cn` drops those. */
const ROLE_CLASS: Record<TypographyRole, string | undefined> = {
  'display-1': styles.display1,
  'display-2': styles.display2,
  'display-3': styles.display3,
  h1: styles.h1,
  h2: styles.h2,
  h3: styles.h3,
  h4: styles.h4,
  'subhead-1': styles.subhead1,
  'subhead-2': styles.subhead2,
  'subhead-3': styles.subhead3,
  lead: styles.lead,
  'body-1': styles.body1,
  'body-2': styles.body2,
  'body-3': styles.body3,
  small: styles.small,
  caption: styles.caption,
  label: styles.label,
  'label-upper': styles.labelUpper,
  eyebrow: styles.eyebrow,
  number: styles.number,
  nav: styles.nav,
};

/*
 * The element each role renders when nobody says otherwise. A default that is usually right beats
 * none: `type="h2"` rendering a `<span>` would put the document outline on every call site, and the
 * outline is what gets got wrong silently. `tag` overrides it.
 */
const ROLE_TAG: Record<TypographyRole, ElementType> = {
  'display-1': 'h1',
  'display-2': 'h2',
  'display-3': 'h2',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  'subhead-1': 'h3',
  'subhead-2': 'h4',
  'subhead-3': 'h5',
  lead: 'p',
  'body-1': 'p',
  'body-2': 'p',
  'body-3': 'p',
  small: 'span',
  caption: 'span',
  label: 'span',
  'label-upper': 'span',
  eyebrow: 'p',
  number: 'span',
  nav: 'span',
};

export interface TypographyProps extends Omit<HTMLAttributes<HTMLElement>, 'color'> {
  /** Which role. Required — there is no sensible default size for arbitrary text. */
  type: TypographyRole;
  /** Overrides the role's default element, for when the outline needs something else. */
  tag?: ElementType;
  /**
   * The brand's two weight opt-outs. Every role sets its own weight — Light for display, headings
   * and prose, Regular for the small uppercase UI roles — so this is only for a run of small UI
   * text that needs to sit up: the brand's `ds-regular` / `ds-medium`.
   */
  weight?: 'regular' | 'medium';
  /**
   * Supporting text in the brand's own sense: NOT grey. This brand de-emphasises by weight and
   * size, so on a light surface muted text stays primary and the smaller role does the work. On a
   * dark surface it goes to white at 72%. For text that must read as secondary at a glance, use
   * `tone="soft"`.
   */
  muted?: boolean;
  /**
   * `soft` is grey-500 (`--ui-ink-soft`): for de-emphasised UI text that has to read as
   * secondary at a glance — a field's hint, a nav section label, "Saved just now", a record's ID.
   * On a dark surface it is white at 72%, the same as `muted`.
   */
  tone?: 'default' | 'soft';
  /**
   * `eyebrow` only. `sm` is the compact eyebrow for a card or a side panel: 12px with wide
   * tracking, where the default is the brand's 14px. The dot and the case are the same.
   */
  size?: 'default' | 'sm';
  /**
   * White text, and the eyebrow's dot in the pale accent. Defaults from the surface: inside a primary
   * `Section` it is already true. Pass it only to override — a light card on a primary section needs
   * `inverse={false}`.
   */
  inverse?: boolean;
  /** Opts one run out of an uppercase role — the brand's `ds-sentence`. */
  sentenceCase?: boolean;
  /** `eyebrow` only: drops the 4px dot, per the brand's `is-plain`. To drop it on every eyebrow
   *  in an app, set `--ui-eyebrow-dot: none` once instead. */
  plain?: boolean;
  /** For when `tag` is an anchor — the catalogue makes an article's kicker and a download row links. */
  href?: string;
  download?: string;
  target?: string;
  rel?: string;
  /** The machine-readable instant, for when `tag` is a `<time>`. */
  dateTime?: string;
  /** The control this labels, for when `tag` is a `<label>`. */
  htmlFor?: string;
  /** Which cells this heads, for when `tag` is a `<th>`; a header without a scope is one a screen
   * reader cannot associate with anything. */
  scope?: 'col' | 'row' | 'colgroup' | 'rowgroup';
  children?: ReactNode;
  className?: string | undefined;
}

/**
 * Text, in one of the type roles.
 *
 * This is the atom every other component's text goes through. The roles are responsive — a display
 * heading is 40px on a phone and 52px from 1024px — and each carries its own weight and tracking,
 * because in this brand those are part of the role rather than separate choices. Headings balance
 * their lines, so a two-line title does not end on one orphaned word.
 *
 * The `tag` is separate from the `type` on purpose: how big something looks and what it means in
 * the document outline are different questions.
 *
 */
export function Typography({
  type,
  tag,
  weight,
  muted = false,
  tone = 'default',
  size = 'default',
  inverse,
  sentenceCase = false,
  plain = false,
  children,
  className,
  ...rest
}: TypographyProps) {
  const Tag = tag ?? ROLE_TAG[type];
  /* The hook runs unconditionally — `inverse ?? useOnDark()` would short-circuit it and break the
     hook order. `??` rather than `||`: `inverse={false}` on a dark surface is a deliberate
     override and must not fall back to the surface. */
  const surfaceIsDark = useOnDark();
  const onDark = inverse ?? surfaceIsDark;
  return (
    <Tag
      className={cn(
        ROLE_CLASS[type],
        type === 'eyebrow' && size === 'sm' && styles.eyebrowSm,
        weight === 'regular' && styles.regular,
        weight === 'medium' && styles.medium,
        muted && styles.muted,
        tone === 'soft' && styles.soft,
        onDark && styles.inverse,
        sentenceCase && styles.sentence,
        plain && styles.plain,
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

