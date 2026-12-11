"use client";

import { useState } from "react";

interface EnvelopeLayer {
  id: string;
  code: string;
  name: string;
  status: string;
  statusTone: "current" | "development" | "roadmap";
  scopeSummary: string;
  inScope: string[];
  boundaries: string[];
  envelopeSpecs: Array<{ label: string; value: string }>;
}

const ENVELOPE_LAYERS: EnvelopeLayer[] = [
  {
    id: "workbench",
    code: "LAYER 01",
    name: "Software Workbench",
    status: "Current foundation",
    statusTone: "current",
    scopeSummary:
      "Local recorded-data electrothermal analysis workbench for importing battery test files, fitting single-cell models, inspecting residuals and exporting reproducible studies.",
    inScope: [
      "Recorded time-series import (CSV / test logs) with timestamp and metadata provenance.",
      "Single-cell electrothermal modelling, residual inspection and uncertainty interval evaluation.",
      "Reproducible study packages with explicit model version and baseline comparison.",
    ],
    boundaries: [
      "File-based analysis only — does not directly energize hardware or claim field pack certification.",
      "9 Dec 2026 benchmarks report both strengths and limitations (including 38.3% temperature coverage and next-capacity reference parity).",
    ],
    envelopeSpecs: [
      { label: "Data mode", value: "Recorded files" },
      { label: "Current scope", value: "Single-cell focus" },
      { label: "Hardware actuation", value: "None (offline)" },
    ],
  },
  {
    id: "bench",
    code: "LAYER 02",
    name: "Supervised Physical Bench",
    status: "First configuration under development",
    statusTone: "development",
    scopeSummary:
      "Proposed supervised laboratory hardware-and-software station connecting an approved battery to a programmable source/sink or protected DC load with full timestamped capture.",
    inScope: [
      "Supervised charge, programmed discharge steps/rests and compatible external DC load profiles.",
      "Synchronised V/I/T acquisition with recorded setpoints, mode, events and stop reasons.",
      "Strict separation between frozen model forecasts and independent later measured physical runs.",
    ],
    boundaries: [
      "Not a certified battery safety, abuse, thermal runaway or compliance test rig.",
      "Independent hardware interlocks, physical emergency stop and operator procedures remain authoritative.",
    ],
    envelopeSpecs: [
      { label: "Proposed envelope", value: "Up to 60 V DC / 20 A / 1 kW" },
      { label: "Safety authority", value: "Hardware E-stop & interlocks" },
      { label: "Certification", value: "Non-certified lab bench" },
    ],
  },
  {
    id: "agentic",
    code: "LAYER 03",
    name: "Agentic Workflow Roadmap",
    status: "Proposed roadmap · Human-authorised",
    statusTone: "roadmap",
    scopeSummary:
      "Planned bounded tool-execution layer that assists engineers with structured dataset inspection, residual summaries and candidate next-test proposals under explicit human approval.",
    inScope: [
      "Structured read-only analysis of recorded runs, anomalies and calibration gaps.",
      "Drafting candidate next-experiment profiles with explicit rationale and assumption logs.",
      "Strict separation between analytical tool execution and any human-authorised equipment step.",
    ],
    boundaries: [
      "No autonomous live-power control — AI cannot energize equipment, override limits or approve unsafe settings.",
      "PlantLens does not claim deployed autonomous hardware control.",
    ],
    envelopeSpecs: [
      { label: "Control authority", value: "Human authorisation only" },
      { label: "Live power access", value: "Prohibited" },
      { label: "Audit trail", value: "Versioned tool logs" },
    ],
  },
];

export function OperatingEnvelopeMatrix() {
  const [activeId, setActiveId] = useState<string>("workbench");
  const active =
    ENVELOPE_LAYERS.find((layer) => layer.id === activeId) ??
    ENVELOPE_LAYERS[0];

  return (
    <div
      className="env-matrix"
      role="region"
      aria-label="Battery Twin X operating boundary matrix"
    >
      <div className="env-tabs" role="tablist" aria-label="Architecture layers">
        {ENVELOPE_LAYERS.map((layer) => {
          const isActive = layer.id === active.id;
          return (
            <button
              key={layer.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`env-tab${isActive ? " is-active" : ""}`}
              onClick={() => setActiveId(layer.id)}
            >
              <div className="env-tab-top">
                <span className="env-tab-code">{layer.code}</span>
                <span
                  className={`env-dot env-dot--${layer.statusTone}`}
                  aria-hidden="true"
                />
              </div>
              <span className="env-tab-title">{layer.name}</span>
              <span className="env-tab-status">{layer.status}</span>
            </button>
          );
        })}
      </div>

      <div className="env-panel" role="tabpanel">
        <div className="env-panel-head">
          <div>
            <p className="mono env-panel-kicker">
              {active.code} · {active.status.toUpperCase()}
            </p>
            <h3 className="env-panel-title">{active.name}</h3>
            <p className="body-copy" style={{ maxWidth: "720px" }}>
              {active.scopeSummary}
            </p>
          </div>
        </div>

        <div className="env-spec-strip">
          {active.envelopeSpecs.map((spec) => (
            <div key={spec.label} className="env-spec-cell">
              <span className="env-spec-label">{spec.label}</span>
              <span className="env-spec-val">{spec.value}</span>
            </div>
          ))}
        </div>

        <div className="env-columns">
          <div className="env-col">
            <p className="env-col-head">Defined engineering scope</p>
            <ul className="env-list">
              {active.inScope.map((item, i) => (
                <li key={i}>
                  <span className="env-bullet env-bullet--in" aria-hidden="true">
                    +
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="env-col env-col--boundary">
            <p className="env-col-head">Explicit boundary &amp; non-claims</p>
            <ul className="env-list">
              {active.boundaries.map((item, i) => (
                <li key={i}>
                  <span
                    className="env-bullet env-bullet--limit"
                    aria-hidden="true"
                  >
                    !
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
