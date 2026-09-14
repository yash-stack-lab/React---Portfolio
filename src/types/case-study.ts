import type { ProjectLink } from './project-link';
import type { ProjectMedia } from './project-media';

/**
 * One node in an architecture diagram — rendered as a blueprint box with a
 * mono label. `layer` groups nodes into ordered left→right columns
 * (0 = leftmost), so the layout stays responsive without SVG math.
 */
export interface ArchNode {
  /** Unique id — edge endpoints reference this. */
  id: string;
  /** Primary mono label, e.g. "React SPA". */
  label: string;
  /** Optional sub-label, e.g. "Vite · TS". */
  detail?: string;
  /** Optional destination (docs, repo) — reserved, not yet rendered. */
  href?: string;
  /** Column index; nodes in the same layer render stacked in one column. */
  layer: number;
}

/** A directed edge between two nodes. `label` renders as a flow note. */
export interface ArchEdge {
  /** Source node id. */
  from: string;
  /** Target node id. */
  to: string;
  /** Optional short descriptor, e.g. "REST · JSON". */
  label?: string;
}

/**
 * A structure/flow diagram driven by node + edge data instead of raw SVG.
 * `alt` is required (a11y). This is the Phase-12 "architecture visualization"
 * model — content is authored by the owner, never derived or invented.
 */
export interface CaseStudyArchitecture {
  /** Ordered arrangement of nodes. */
  nodes: ArchNode[];
  /** Directed edges between nodes. */
  edges: ArchEdge[];
  /** Accessible description of the diagram. Required. */
  alt: string;
  /** Optional caption under the diagram. */
  caption?: string;
}

/**
 * An architecture / flow diagram.
 * Rendered as hand-authored inline SVG in the system's "blueprint" style
 * (hairline boxes, right-angle connectors, mono labels), `currentColor`-aware
 * so it adapts to the active theme. `alt` is required (a11y).
 */
export interface CaseStudyDiagram {
  /** Inline SVG markup. */
  svg: string;
  /** Accessible description of the diagram. Required. */
  alt: string;
  /** Optional caption under the diagram. */
  caption?: string;
}

/**
 * Shared shell for every case-study section: a `heading` (rendered in the
 * display face) and an optional custom `eyebrow` (mono label). When
 * `eyebrow` is absent, the renderer derives it from the section index and
 * heading (e.g. `— 03 · THE PROBLEM —`), keeping the editorial grammar
 * consistent system-wide.
 */
interface SectionShell {
  heading: string;
  eyebrow?: string;
}

/**
 * A case-study body is an ordered array of these sections.
 *
 * **Presence contract:** sections render in array order; a section that has
 * no data is simply NOT in the array. Nothing is ever padded or fabricated.
 *
 * **Renderer contract:** one switch on `kind`; adding a future section kind
 * means adding one union member here and one render case — nothing else.
 */
export type CaseStudySection =
  | (SectionShell & {
      kind: 'prose';
      paragraphs: string[];
      /** First section may be marked as the lead paragraph (larger body type). */
      lead?: boolean;
    })
  | (SectionShell & {
      kind: 'datagrid';
      /** Rows of `[label, value]` — rendered as mono-labeled data (e.g. Results). */
      rows: [label: string, value: string][];
    })
  | (SectionShell & {
      kind: 'features';
      items: { term: string; text: string }[];
    })
  | (SectionShell & {
      kind: 'diagram';
      diagram: CaseStudyDiagram;
    })
  | (SectionShell & {
      kind: 'architecture';
      architecture: CaseStudyArchitecture;
    })
  | (SectionShell & {
      kind: 'gallery';
      figures: ProjectMedia[];
    })
  | (SectionShell & {
      kind: 'links';
      links: ProjectLink[];
    })
  | (SectionShell & {
      kind: 'quote';
      text: string;
      attribution?: string;
    });

/** Discriminated-union key — useful for exhaustive render switches. */
export type CaseStudySectionKind = CaseStudySection['kind'];