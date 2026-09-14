export const siteUrl = "https://yashkashti.me";
export const siteName = "Yash Kashti";
export const siteDescription =
  "The portfolio of Yash Kashti — a goal oriented and focused software engineer with an eye for detail, building web applications end-to-end.";
export const ogImage = `${siteUrl}/og-image.png`;

export function formatTitle(crumb?: string): string {
  return crumb ? `${crumb} · ${siteName}` : siteName;
}

/** Resolve a site-root-relative path (or absolute path) to an absolute URL. */
export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}

export interface DocumentMeta {
  title?: string;
  description?: string;
  /** Site-root-relative path (e.g. "/work/herb-house"). Defaults to the current route. */
  path?: string;
  type?: "website" | "article";
  /** Absolute image URL for OG/Twitter preview. Defaults to the site-wide og-image. */
  image?: string;
  /** Structured-data (JSON-LD) documents to attach to `<head>`. */
  jsonLd?: Record<string, unknown>[];
}