import { useEffect, useRef } from "react";

import {
  absoluteUrl,
  formatTitle,
  ogImage,
  siteName,
  type DocumentMeta,
} from "@/lib/meta";

type MetaAttribute = "name" | "property";

function upsertMeta(attr: MetaAttribute, key: string, content: string): void {
  const selector = `meta[${attr}="${key}"]`;
  const existing = document.head.querySelector<HTMLMetaElement>(selector);
  const meta =
    existing ??
    (() => {
      const el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
      return el;
    })();
  meta.setAttribute("content", content);
}

/**
 * Owns the per-page `<head>` surface: title, description, canonical URL,
 * Open Graph, Twitter cards, and JSON-LD. Only the fields a page provides
 * are touched — the static defaults in index.html cover the rest, and a
 * page that withholds a field intentionally keeps the previous value out
 * (presence-driven, same rule as the content model).
 */
export function useDocumentMeta(meta: DocumentMeta): void {
  const { title, description, path, type, image, jsonLd } = meta;
  const ldScripts = useRef<HTMLScriptElement[]>([]);

  useEffect(() => {
    const pageTitle = formatTitle(title);
    document.title = pageTitle;
    upsertMeta("property", "og:title", pageTitle);
    upsertMeta("name", "twitter:title", pageTitle);
  }, [title]);

  useEffect(() => {
    if (description == null) return;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:description", description);
    upsertMeta("name", "twitter:description", description);
  }, [description]);

  useEffect(() => {
    const canonical = absoluteUrl(
      path ?? (typeof window !== "undefined" ? window.location.pathname : "/"),
    );
    const existing =
      document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const link =
      existing ??
      (() => {
        const el = document.createElement("link");
        el.rel = "canonical";
        document.head.appendChild(el);
        return el;
      })();
    link.href = canonical;
    upsertMeta("property", "og:url", canonical);
  }, [path]);

  useEffect(() => {
    upsertMeta("property", "og:type", type ?? "website");
  }, [type]);

  useEffect(() => {
    const preview = image ?? ogImage;
    upsertMeta("property", "og:image", preview);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:image", preview);
  }, [image]);

  useEffect(() => {
    upsertMeta("property", "og:site_name", siteName);
  }, []);

  useEffect(() => {
    for (const script of ldScripts.current) script.remove();
    ldScripts.current = [];

    if (!jsonLd) return;

    for (const doc of jsonLd) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(doc);
      document.head.appendChild(script);
      ldScripts.current.push(script);
    }

    return () => {
      for (const script of ldScripts.current) script.remove();
      ldScripts.current = [];
    };
  }, [jsonLd]);
}