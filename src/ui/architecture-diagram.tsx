import { Fragment, useMemo, type ReactElement } from "react";

import type {
  ArchEdge,
  ArchNode,
  CaseStudyArchitecture,
} from "@/types";

/**
 * Layered structure/flow diagram (Phase-12 architecture visualization).
 *
 * Blueprint voice: hairline-bordered mono node boxes laid out in left→right
 * layers, chevron connectors between layers. Pure CSS layout — no SVG math —
 * so it stays crisp at any width: columns on `sm+`, a single stacked column
 * with ↓ connectors on small screens. `alt` labels the whole diagram for
 * assistive tech; edge labels render as flow notes beneath.
 */
export function ArchitectureDiagram({
  architecture,
}: {
  architecture: CaseStudyArchitecture;
}): ReactElement {
  const { nodes, edges, alt } = architecture;

  const layers = useMemo(() => {
    const byLayer = new Map<number, ArchNode[]>();
    for (const node of nodes) {
      const group = byLayer.get(node.layer) ?? [];
      group.push(node);
      byLayer.set(node.layer, group);
    }
    return [...byLayer.entries()]
      .sort(([a], [b]) => a - b)
      .map(([, group]) => group);
  }, [nodes]);

  const flowNotes = edges.filter((edge): edge is ArchEdge & { label: string } =>
    Boolean(edge.label),
  );

  if (layers.length === 0) return <></>;

  return (
    <div>
      <div
        role="img"
        aria-label={alt}
        className="overflow-x-auto rounded-radius-sm border border-ink-100 bg-paper-50 py-6 sm:px-6"
      >
        <div className="flex flex-col gap-4 sm:min-w-[420px] sm:flex-row sm:items-center sm:gap-5">
          {layers.map((group, i) => (
            <Fragment key={`layer-${i}`}>
              {i > 0 ? (
                <span
                  aria-hidden="true"
                  className="mx-auto self-center font-mono text-data text-ink-500 sm:mx-0"
                >
                  →<span className="sm:hidden">↓</span>
                </span>
              ) : null}
              <ol
                className="flex min-w-44 flex-1 flex-col items-stretch justify-center gap-3"
                aria-label={i === 0 ? "entry points" : "next layer"}
              >
                {group.map((node) => (
                  <li
                    key={node.id}
                    className="rounded-radius-sm border border-ink-100 bg-paper-50 px-4 py-3"
                  >
                    <span className="block font-mono text-caption font-medium text-ink-900">
                      {node.label}
                    </span>
                    {node.detail ? (
                      <span className="mt-0.5 block font-mono text-caption text-ink-500">
                        {node.detail}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            </Fragment>
          ))}
        </div>
      </div>

      {flowNotes.length > 0 ? (
        <ul className="mt-4 space-y-1">
          {flowNotes.map((edge, i) => (
            <li
              key={`edge-${i}`}
              className="font-mono text-caption text-ink-500"
            >
              {edge.label}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}