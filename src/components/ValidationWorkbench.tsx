"use client";

import Link from "next/link";
import { useState } from "react";
import { BATTERY_VALIDATION_RESULTS } from "@/data/site";

interface ValidationWorkbenchProps {
  compact?: boolean;
}

const ENDPOINT_NOTES: Record<string, { summary: string; caveat: string }> = {
  "Time to voltage cutoff": {
    summary:
      "82.1% lower mean absolute error than the simple reference baseline across 643 evaluated recorded discharge cases.",
    caveat:
      "Observed 80% interval coverage is 72.8% (slightly below the 80% calibration target).",
  },
  "Remaining energy": {
    summary:
      "62.2% lower mean absolute error than the simple reference baseline across 660 evaluated recorded cases.",
    caveat:
      "Observed 80% interval coverage is 82.9% — closest to the 80% target among all four endpoints.",
  },
  "Surface temperature rise": {
    summary:
      "35.9% lower mean absolute error than the simple reference baseline across 660 evaluated recorded cases.",
    caveat:
      "Known limitation: observed interval coverage was poor (38.3% vs. 80% target) and requires further thermal uncertainty calibration.",
  },
  "Next capacity check": {
    summary:
      "Model MAE (0.0286 Ah) was slightly higher (+4.0%) than the simple last measured-capacity reference (0.0275 Ah) across 670 cases.",
    caveat:
      "Reported transparently without cherry-picking: where a simple reference outperforms the model, the model is not claimed to win.",
  },
};

export function ValidationWorkbench({
  compact = false,
}: ValidationWorkbenchProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"explorer" | "table">("explorer");

  const active = BATTERY_VALIDATION_RESULTS[selectedIndex];
  const maxMae = Math.max(active.modelNumeric, active.referenceNumeric);
  const modelBarPct = Math.max(4, (active.modelNumeric / maxMae) * 100);
  const refBarPct = Math.max(4, (active.referenceNumeric / maxMae) * 100);
  const deltaPct =
    ((active.modelNumeric - active.referenceNumeric) /
      active.referenceNumeric) *
    100;
  const formattedDelta =
    deltaPct <= 0
      ? `${deltaPct.toFixed(1)}% vs. reference`
      : `+${deltaPct.toFixed(1)}% (reference lower)`;
  const notes = ENDPOINT_NOTES[active.endpoint];
  const isPoorCoverage = active.coveragePct < 60;

  return (
    <div
      className="val-workbench"
      role="region"
      aria-label="Battery Twin X recorded-data benchmark explorer"
    >
      <div className="val-workbench-head">
        <div>
          <p className="val-kicker">
            RECORDED-DATA EVALUATION · 9 DEC 2026 SPECIFICATION
          </p>
          <p className="val-subline">
            File-based software workbench benchmarks against simple reference
            baselines — not independent physical bench validation.
          </p>
        </div>

        <div className="val-mode-group" role="group" aria-label="View mode">
          <button
            type="button"
            className={`val-mode-btn${viewMode === "explorer" ? " is-active" : ""}`}
            onClick={() => setViewMode("explorer")}
            aria-pressed={viewMode === "explorer"}
          >
            Interactive view
          </button>
          <button
            type="button"
            className={`val-mode-btn${viewMode === "table" ? " is-active" : ""}`}
            onClick={() => setViewMode("table")}
            aria-pressed={viewMode === "table"}
          >
            Full table (4)
          </button>
        </div>
      </div>

      {viewMode === "explorer" ? (
        <div className="val-body">
          <div
            className="val-tabs"
            role="tablist"
            aria-label="Evaluated battery endpoints"
          >
            {BATTERY_VALIDATION_RESULTS.map((row, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={row.endpoint}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`val-tab${isSelected ? " is-active" : ""}`}
                  onClick={() => setSelectedIndex(idx)}
                >
                  <span className="val-tab-idx">0{idx + 1}</span>
                  <span className="val-tab-name">{row.endpoint}</span>
                  <span
                    className={`val-tab-metric${
                      !row.modelBetter ? " is-caution" : ""
                    }`}
                  >
                    {row.modelMae}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="val-detail" role="tabpanel">
            <div className="val-detail-top">
              <div>
                <h3 className="val-endpoint-title">{active.endpoint}</h3>
                <p className="val-cases">
                  {active.cases} evaluated recorded cases · MAE comparison &amp;
                  80% interval calibration
                </p>
              </div>
              <span
                className={`val-delta-badge${
                  active.modelBetter ? " is-better" : " is-caution"
                }`}
              >
                {formattedDelta}
              </span>
            </div>

            <div className="val-charts">
              {/* MAE Comparison */}
              <div className="val-metric-card">
                <div className="val-metric-head">
                  <span className="val-metric-label">
                    Mean Absolute Error (lower is better)
                  </span>
                  <span className="val-metric-unit">Unit: {active.unit}</span>
                </div>

                <div className="val-bar-row">
                  <div className="val-bar-meta">
                    <span className="val-bar-name">Battery Twin X Model</span>
                    <strong className="val-bar-val">{active.modelMae}</strong>
                  </div>
                  <div className="val-bar-track">
                    <div
                      className={`val-bar-fill${
                        active.modelBetter
                          ? " val-bar-fill--model"
                          : " val-bar-fill--caution"
                      }`}
                      style={{ width: `${modelBarPct}%` }}
                    />
                  </div>
                </div>

                <div className="val-bar-row">
                  <div className="val-bar-meta">
                    <span className="val-bar-name">Simple Reference</span>
                    <span className="val-bar-val val-bar-val--muted">
                      {active.referenceMae}
                    </span>
                  </div>
                  <div className="val-bar-track">
                    <div
                      className="val-bar-fill val-bar-fill--ref"
                      style={{ width: `${refBarPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Coverage Calibration */}
              <div className="val-metric-card">
                <div className="val-metric-head">
                  <span className="val-metric-label">
                    Interval Calibration Coverage
                  </span>
                  <span className="val-metric-unit">Target: 80.0%</span>
                </div>

                <div className="val-cov-readout">
                  <span
                    className={`val-cov-number${
                      isPoorCoverage ? " is-caution" : ""
                    }`}
                  >
                    {active.coverage}
                  </span>
                  <span className="val-cov-status">
                    {isPoorCoverage
                      ? "Under-calibrated — active improvement item"
                      : Math.abs(active.coveragePct - 80) <= 5
                        ? "Near 80% target band"
                        : "Below 80% nominal band"}
                  </span>
                </div>

                <div className="val-cov-scale" aria-hidden="true">
                  <div className="val-cov-track">
                    <div
                      className={`val-cov-fill${
                        isPoorCoverage ? " is-caution" : ""
                      }`}
                      style={{ width: `${Math.min(100, active.coveragePct)}%` }}
                    />
                    <div className="val-cov-target" style={{ left: "80%" }}>
                      <span>80%</span>
                    </div>
                  </div>
                  <div className="val-cov-ticks">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
            </div>

            {notes && (
              <div className="val-notes">
                <p>
                  <strong>Observation:</strong> {notes.summary}
                </p>
                <p>
                  <strong>Limitation / context:</strong> {notes.caveat}
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="table-wrap" style={{ border: "none", borderRadius: 0 }}>
          <table className="data-table">
            <caption className="sr-only">
              Battery Twin X recorded-data workbench evaluation summary: model
              MAE versus reference baseline MAE and observed 80% prediction
              interval coverage.
            </caption>
            <thead>
              <tr>
                <th scope="col">Endpoint</th>
                <th scope="col" className="num">
                  Evaluated cases
                </th>
                <th scope="col" className="num">
                  Model MAE
                </th>
                <th scope="col" className="num">
                  Reference MAE
                </th>
                <th scope="col" className="num">
                  Observed coverage (80% target)
                </th>
              </tr>
            </thead>
            <tbody>
              {BATTERY_VALIDATION_RESULTS.map((row) => (
                <tr key={row.endpoint}>
                  <td>
                    <strong>{row.endpoint}</strong>
                  </td>
                  <td className="num">{row.cases}</td>
                  <td className="num">
                    <strong
                      style={{
                        color: row.modelBetter
                          ? "var(--pl-ink)"
                          : "var(--pl-muted)",
                      }}
                    >
                      {row.modelMae}
                    </strong>
                  </td>
                  <td className="num">{row.referenceMae}</td>
                  <td className="num">
                    <span>{row.coverage}</span>
                    <span
                      className="coverage-bar-track"
                      aria-hidden="true"
                      title={`Observed coverage: ${row.coverage}`}
                    >
                      <span
                        className={`coverage-bar-fill${
                          row.coveragePct < 60
                            ? " coverage-bar-fill--low"
                            : ""
                        }`}
                        style={{ width: `${Math.min(100, row.coveragePct)}%` }}
                      />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {compact && (
        <div className="val-compact-foot">
          <span>
            Full 4-endpoint methodology, physical bench protocol and operating
            limits are documented on the Battery Twin X page.
          </span>
          <Link href="/products/battery-twin#validation" className="text-link">
            <span>Inspect full validation evidence</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      )}
    </div>
  );
}
