"use client";

import { useState } from "react";

interface DiagramNode {
  code: string;
  title: string;
  description: string;
}

interface ArchitectureDiagramProps {
  title: string;
  nodes: DiagramNode[];
  safetyNote: string;
  safetyTag: string;
  variant?: "dark" | "light";
}

export function ArchitectureDiagram({
  title,
  nodes,
  safetyNote,
  safetyTag,
  variant = "dark",
}: ArchitectureDiagramProps) {
  const isLight = variant === "light";
  const [activeIndex, setActiveIndex] = useState(0);
  const activeNode = nodes[activeIndex] ?? nodes[0];

  return (
    <div
      className={`arch-diagram${isLight ? " arch-diagram--light" : ""}`}
      role="region"
      aria-label={title}
    >
      <div className="arch-header">
        <span className="arch-title mono">{title}</span>
        <span className="arch-meta mono">
          Stage {activeIndex + 1} of {nodes.length} · Select a stage to inspect
        </span>
      </div>

      <div className="arch-steps" role="tablist" aria-label={`${title} stages`}>
        {nodes.map((node, index) => {
          const isActive = index === activeIndex;
          const isReached = index <= activeIndex;
          return (
            <button
              key={node.code}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(index)}
              className={`arch-node${isActive ? " is-active" : ""}${
                isReached ? " is-reached" : ""
              }`}
            >
              <div className="arch-node-top">
                <span className="arch-node-code">{node.code}</span>
                {index < nodes.length - 1 && (
                  <svg
                    width="18"
                    height="12"
                    viewBox="0 0 18 12"
                    fill="none"
                    aria-hidden="true"
                    className={`arch-arrow${isReached ? " is-lit" : ""}`}
                  >
                    <path
                      d="M1 6h14M11 1.5L15.5 6 11 10.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="square"
                    />
                  </svg>
                )}
              </div>
              <h3 className="arch-node-title">{node.title}</h3>
              <p className="arch-node-desc">{node.description}</p>
            </button>
          );
        })}
      </div>

      {activeNode && (
        <div className="arch-inspector" role="tabpanel">
          <div className="arch-inspector-tag">
            <span className="arch-pulse" aria-hidden="true" />
            <span>
              ACTIVE PATH · {activeNode.code} — {activeNode.title}
            </span>
          </div>
          <p className="arch-inspector-copy">{activeNode.description}</p>
        </div>
      )}

      <div className="arch-safety-bar">
        <span className="arch-safety-tag">{safetyTag}</span>
        <span className="arch-safety-note">{safetyNote}</span>
      </div>
    </div>
  );
}
