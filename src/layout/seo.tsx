import { useDocumentMeta } from "@/hooks/use-document-meta";
import type { DocumentMeta } from "@/lib/meta";

export function Seo(props: DocumentMeta) {
  useDocumentMeta(props);
  return null;
}