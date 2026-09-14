/**
 * Shared primitives for the portfolio content model.
 *
 * These exist so the domain types can point at a single well-documented
 * meaning for "URL" and "freeform period label" instead of raw `string`.
 */

/** A fully-formed URL (https://, mailto:, tel: …). */
export type Url = string;

/**
 * A label for a period of time, preserved verbatim from the source
 * (e.g. "2019 - 2023", "2017"). Freeform on purpose — the source is
 * the source of truth for wording; structured `startYear`/`endYear`
 * fields (when needed) are declared per-type.
 */
export type DateLabel = string;

/**
 * Widening helper for open enum-like string unions: known values are
 * literals for the renderer, but content files may introduce new values
 * (a future project domain, a new platform) without a type widening to
 * plain `string` and losing exhaustiveness feedback.
 */
export type KnownOrString<T extends string> = T | (string & {});