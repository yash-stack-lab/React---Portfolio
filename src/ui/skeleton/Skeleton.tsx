import { cn } from '@/lib/cn';
import { VisuallyHidden } from '@/ui/visually-hidden';
import { useStrings } from '@/lib/i18n';
import styles from './Skeleton.module.scss';

export interface SkeletonProps {
  /**
   * Which of the brand's placeholder shapes.
   *
   * The design system's loading module builds every placeholder out of exactly two: a line and a
   * disc. `block` is the third case those two cannot cover — a card or a chart standing in for
   * itself — and takes its size from `width`/`height` like the others.
   */
  shape?: 'line' | 'circle' | 'block';
  /** Any CSS length. The brand's own sheet uses 60%, 90%, 40% for its three lines. */
  width?: string | undefined;
  /** Any CSS length. Ignored for `line`, whose height is the brand's 11px. */
  height?: string | undefined;
  /** Taller lines, for a heading rather than body copy. `line` only. */
  size?: 'text' | 'heading';
  /**
   * What is loading, for a screen reader.
   *
   * The shapes themselves are `aria-hidden` — a shimmer is not information. Pass this on ONE
   * skeleton in a group, not on each: four placeholders announcing "loading" is four
   * announcements for one wait. Omit it entirely when something else already says so.
   */
  label?: string | undefined;
  className?: string | undefined;
}

/**
 * The shape of what is coming, while it comes.
 *
 * BUILT FROM the design system's own loading module (U11). Layout stability is the argument for a
 * skeleton, not decoration: placeholders mirror what actually arrives, so nothing moves when the
 * data lands. Which means the CALLER sizes them — a component that guesses at a layout it cannot
 * see produces a page that still jumps, only later.
 *
 * Compose a group directly, or use `SkeletonText` for a run of lines:
 *
 *     <Skeleton shape="circle" width="44px" height="44px" label="Loading profile" />
 *     <SkeletonText lines={3} />
 */
export function Skeleton({
  shape = 'line',
  width,
  height,
  size = 'text',
  label,
  className,
}: SkeletonProps) {
  const { t } = useStrings();
  return (
    <>
      <span
        className={cn(
          styles.box,
          shape === 'line' && styles.line,
          shape === 'line' && size === 'heading' && styles.heading,
          shape === 'circle' && styles.circle,
          className,
        )}
        style={{ width, height: shape === 'line' ? undefined : height }}
        aria-hidden="true"
      />
      {label === undefined ? null : (
        <VisuallyHidden role="status">{label || t('loading.label')}</VisuallyHidden>
      )}
    </>
  );
}

export interface SkeletonTextProps {
  /** How many lines of copy are coming. */
  lines?: number;
  /**
   * The widths to cycle through, so the block reads as prose.
   *
   * Defaults to the brand's own three. A caller who knows the real shape should say so — this is
   * a stand-in for text they have seen and we have not.
   */
  widths?: string[];
  label?: string | undefined;
  className?: string | undefined;
}

/** A paragraph that has not arrived. Use it as `Skeleton.Text`.  *
 */
export function SkeletonText({
  lines = 3,
  widths = ['60%', '90%', '40%'],
  label,
  className,
}: SkeletonTextProps) {
  return (
    <span className={cn(styles.text, className)}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} width={widths[i % widths.length]} label={i === 0 ? label : undefined} />
      ))}
    </span>
  );
}


