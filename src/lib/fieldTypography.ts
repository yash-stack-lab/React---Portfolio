/**
 * Minimal field typography stub for the portfolio.
 *
 * The UI kit's form controls use this to emit CSS variables for font sizing.
 * For the portfolio we only need the type and a no-op vars helper.
 */
export type FieldSize = 'sm' | 'md' | 'lg';
export type FieldDensity = 'comfortable' | 'compact';

/**
 * The control's own text size type. The portfolio doesn't use per-size type
 * steps, so this is a minimal type that accepts the brand's size names.
 */
export type FieldTypography = string;

/**
 * Returns CSS custom property declarations for a given field typography.
 * The portfolio doesn't use per-size type steps, so this returns an empty object.
 */
export function fieldTypographyVars(typography?: FieldTypography): Record<string, string> {
  void typography;
  return {};
}
