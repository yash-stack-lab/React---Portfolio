import type { ReactNode } from 'react';
import { Typography } from '@/ui/typography';
import { cn } from '@/lib/cn';
import styles from './SectionHeader.module.scss';

export interface SectionHeaderProps {
  title: string;
  /** Where the page sits - a `Breadcrumb`, above the title. */
  breadcrumb?: ReactNode;
  /** The small uppercase label above the title, with its leading dot. */
  eyebrow?: string;
  /** One sentence under the title. A caption, not the content. */
  sub?: string;
  /** Actions opposite the title: a primary button, an export, a date control. */
  actions?: ReactNode;
  /** `page` heads a page; `compact` heads a card, a panel or a drawer. */
  size?: 'page' | 'compact';
  /**
   * The title's type role. A page defaults to `h2` (24px), the size an app page's title takes;
   * `display-3` is the larger uppercase masthead of a landing page. `titleAs` stays separate: how
   * big the heading looks and where it sits in the outline are different questions.
   */
  titleType?: 'display-3' | 'h1' | 'h2' | 'h3';
  /** `page` only: a hairline under the header, setting the page's content apart from its title. */
  divider?: boolean;
  /**
   * Where the actions sit against the title block on a wide screen: `end` lines them up with its
   * last line (the default, so a button sits level with the standfirst); `start` with its first.
   */
  align?: 'start' | 'end';
  /** The brand's 3px spectrum rule under the header. Landing-page mastheads only. */
  rule?: boolean;
  /** Opts a page/section title out of an uppercase display role. */
  titleSentenceCase?: boolean;
  titleAs?: 'h1' | 'h2' | 'h3';
  className?: string;
}

/**
 * The head of a page or a section: breadcrumb, eyebrow, title, one-line standfirst and actions.
 *
 * Semantic heading level is a property of the page outline, not visual size. Default to `h2` to
 * avoid accidental multiple-H1 pages; pass `titleAs="h1"` explicitly for the primary page title.
 */
export function SectionHeader({
  title,
  breadcrumb,
  eyebrow,
  sub,
  actions,
  size = 'page',
  divider = false,
  align = 'end',
  rule = false,
  titleType,
  titleSentenceCase,
  titleAs,
  className,
}: SectionHeaderProps) {
  const role = titleType ?? (size === 'page' ? 'display-3' : 'h3');
  const sentenceCase = titleSentenceCase ?? size === 'page';
  const tag = titleAs ?? 'h2';
  return (
    <>
      <header
        className={cn(
          styles.root,
          size === 'compact' && styles.compact,
          size === 'page' && divider && styles.divider,
          align === 'start' && styles.alignStart,
          className,
        )}
      >
        <div className={styles.main}>
          {breadcrumb ? <div className={styles.breadcrumb}>{breadcrumb}</div> : null}
          {eyebrow ? (
            <Typography type="eyebrow" className={styles.eyebrow}>
              {eyebrow}
            </Typography>
          ) : null}
          <Typography type={role} tag={tag} sentenceCase={sentenceCase}>
            {title}
          </Typography>
          {sub ? (
            <Typography
              type={size === 'compact' ? 'caption' : 'body-3'}
              tone={size === 'compact' ? 'soft' : 'default'}
              className={styles.sub}
            >
              {sub}
            </Typography>
          ) : null}
        </div>
        {actions ? <div className={styles.actions}>{actions}</div> : null}
      </header>
      {rule ? <div className={styles.spectrum} aria-hidden="true" /> : null}
    </>
  );
}

