import type { Metadata } from "next";
import Link from "next/link";
import { ConceptFigure } from "@/components/ConceptFigure";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { Reveal } from "@/components/Reveal";
import { ValidationWorkbench } from "@/components/ValidationWorkbench";
import { OperatingEnvelopeMatrix } from "@/components/OperatingEnvelopeMatrix";

export const metadata: Metadata = {
  title: "Battery Twin X — Battery Agentic Digital Twin",
  description:
    "Connect battery electrothermal modelling, recorded experimental data and planned supervised physical validation with explicit provenance and uncertainty.",
};

const WORKBENCH_FOUNDATION = [
  "Import and inspect supported recorded voltage, current and temperature data with units and explicit provenance.",
  "Investigate electrical and thermal response using a model-based single-cell electrothermal workflow with visible equivalent-circuit/thermal parameters, operating conditions and assumptions.",
  "Review forecasts for time to voltage cutoff, remaining energy, surface temperature rise and next capacity checks against independent measured outcomes where data permit.",
  "Compare observed and expected responses, inspect residuals and confidence intervals, identify model limitations and export study evidence.",
];

const WORKBENCH_EXTENSIONS = [
  "Cell and pack configuration workspaces",
  "Expanded chemistry and model library",
  "Virtual operating profile evaluation",
  "Pack and cooling thermal simulations",
  "Degradation trend analysis",
  "BMS algorithm sandbox",
  "Application suitability comparisons",
  "Supported live telemetry and recalibration",
];

const AGENTIC_FLOW_NODES = [
  {
    code: "STEP 01",
    title: "Engineer defines scope",
    description:
      "Engineer specifies the battery question, dataset provenance, model constraints and acceptable operating bounds.",
  },
  {
    code: "STEP 02",
    title: "Approved tool selection",
    description:
      "Software selects only approved data handlers and calibrated model routines to run a bounded simulation or residual analysis.",
  },
  {
    code: "STEP 03",
    title: "Traceable evidence output",
    description:
      "Returns predictions, assumptions, residuals, confidence intervals and candidate next-test suggestions with full provenance.",
  },
  {
    code: "STEP 04",
    title: "Human review & approval",
    description:
      "Engineer evaluates limitations and explicitly approves any physical laboratory procedure or follow-on test plan.",
  },
];

const BENCH_SPECS = [
  {
    label: "Proposed channel",
    value: "48 V-class",
    note: "One supervised pack channel (under development)",
  },
  {
    label: "Proposed envelope",
    value: "60 V / 20 A / 1 kW",
    note: "Simultaneous limits & qualification required; not certified ratings",
  },
  {
    label: "Safety authority",
    value: "Local independent",
    note: "Hardware stop & qualified protection always supersede software",
  },
];

const EXPERIMENT_THEMES = [
  "Voltage sag",
  "Capacity & energy",
  "Charge / discharge profiles",
  "Load transients",
  "Thermal response",
  "Equivalent circuit identification",
  "Model residuals",
  "BMS events",
  "Ageing trends",
  "Application suitability",
];

export default function BatteryTwinPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero" aria-labelledby="btx-hero-heading">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/products">Products</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Battery Twin X</span>
          </nav>

          <div className="split-grid split-center">
            <div className="col-6">
              <div style={{ marginBottom: "18px" }}>
                <span className="status-tag">
                  Workbench foundation · Bench &amp; agentic workflows in development
                </span>
              </div>
              <p className="eyebrow">Battery engineering / Battery Twin X</p>
              <h1 id="btx-hero-heading" className="display-page">
                Understand your battery. Engineer with evidence.
              </h1>
              <p className="lead" style={{ marginTop: "20px" }}>
                Bring battery modelling, experimental data and intelligent
                analysis together to investigate behaviour, compare predictions
                with measurements and plan better engineering tests.
              </p>
              <p
                className="mono"
                style={{
                  marginTop: "16px",
                  fontSize: "12.5px",
                  color: "#A8C5DA",
                  lineHeight: 1.5,
                }}
              >
                Status: Recorded-data workbench foundation; physical bench
                integration and advanced agentic workflows under development.
                Demonstration scope confirmed during evaluation.
              </p>
              <div className="btn-row" style={{ marginTop: "28px" }}>
                <Link
                  href="/contact?interest=battery-twin-software"
                  className="btn btn-primary"
                >
                  Request a demonstration
                </Link>
                <a href="#physical-bench" className="btn btn-secondary">
                  Explore the bench
                </a>
              </div>
            </div>
            <div className="col-6">
              <ConceptFigure
                assetId="04-battery-twin-hero"
                sizes="(max-width: 1080px) 100vw, 48vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Beyond conventional monitoring */}
      <section className="section band-white" aria-labelledby="btx-beyond">
        <div className="container">
          <Reveal>
            <div className="split-grid split-center">
              <div className="col-6">
                <p className="eyebrow">Battery Agentic Digital Twin</p>
                <h2 id="btx-beyond" className="section-heading">
                  Beyond conventional battery monitoring.
                </h2>
                <p className="body-copy" style={{ marginTop: "20px" }}>
                  A measurement shows what happened. A calibrated model can help
                  explain the response, examine assumptions and estimate what
                  might happen next. Battery Twin X aims to connect those steps
                  in one reproducible workflow, with engineering review and
                  explicit uncertainty.
                </p>
                <p className="body-copy" style={{ marginTop: "16px" }}>
                  We keep product layers strictly distinct: the local
                  recorded-data software workbench, the proposed supervised
                  Battery Twin X Bench hardware station, and longer-term
                  multi-physics and agentic roadmap capabilities.
                </p>
              </div>
              <div className="col-6">
                <ConceptFigure
                  assetId="08-battery-physical-to-digital"
                  sizes="(max-width: 1080px) 100vw, 48vw"
                />
              </div>
            </div>

            <div style={{ marginTop: "clamp(40px, 5vw, 64px)" }}>
              <OperatingEnvelopeMatrix />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Software Workbench */}
      <section
        className="section band-porcelain rule-top"
        aria-labelledby="btx-workbench"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">Software workbench</p>
                <h2 id="btx-workbench" className="section-heading">
                  Import, analyse and validate recorded battery data.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  Commercialised narrow-first around transparent single-cell
                  electrothermal analysis, residual inspection and reproducible
                  study export.
                </p>
              </div>
            </div>

            <div className="split-grid">
              <div className="col-7">
                <p
                  className="mono"
                  style={{
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--pl-cobalt)",
                    marginBottom: "14px",
                  }}
                >
                  Core recorded-data foundation
                </p>
                <ul className="spec-list">
                  {WORKBENCH_FOUNDATION.map((point, idx) => (
                    <li key={idx}>
                      <span className="spec-marker">0{idx + 1}</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: "36px" }}>
                  <p
                    className="mono"
                    style={{
                      fontSize: "12px",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "var(--pl-muted)",
                      marginBottom: "14px",
                    }}
                  >
                    Proposed roadmap extensions (not yet shipping as validated pack platform)
                  </p>
                  <ul className="chip-list">
                    {WORKBENCH_EXTENSIONS.map((ext) => (
                      <li key={ext} className="chip">
                        {ext}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="col-5">
                <ConceptFigure
                  assetId="12-battery-electrothermal-concept"
                  sizes="(max-width: 1080px) 100vw, 40vw"
                  caption="Concept illustration — conceptual electrothermal view only, not measured thermal results or actual software UI."
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Agentic Intelligence Roadmap (Dark Editorial Band) */}
      <section
        className="section band-midnight rule-top"
        aria-labelledby="btx-agentic"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <div style={{ marginBottom: "16px" }}>
                  <span className="status-tag status-tag--research">
                    Proposed roadmap · Human-authorised workflows
                  </span>
                </div>
                <p className="eyebrow">Agentic intelligence</p>
                <h2 id="btx-agentic" className="section-heading">
                  Bounded tool execution with human authorization.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  Planned agentic workflows assist engineers with structured
                  data inspection, model execution and next-test planning—while
                  keeping tool execution and human authorization strictly
                  separate.
                </p>
              </div>
            </div>

            <ArchitectureDiagram
              title="Battery Twin X — Proposed Bounded Agentic Workflow"
              nodes={AGENTIC_FLOW_NODES}
              safetyTag="NO AUTONOMOUS LIVE CONTROL"
              safetyNote="AI must not bypass operating envelopes, approve unsafe settings or energize equipment. PlantLens does not claim deployed autonomous hardware control."
              variant="dark"
            />
          </Reveal>
        </div>
      </section>

      {/* Physical Bench */}
      <section
        id="physical-bench"
        className="section band-white rule-top"
        aria-labelledby="btx-bench"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <div style={{ marginBottom: "16px" }}>
                  <span className="status-tag">
                    First configuration under development
                  </span>
                </div>
                <p className="eyebrow">Battery Twin X Bench</p>
                <h2 id="btx-bench" className="section-heading">
                  Connect an approved battery. Apply an approved load. Explain
                  the result.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  A proposed supervised hardware-and-software station designed
                  to bring repeatable load profiles, timestamped capture and
                  measured-versus-predicted review into the lab.
                </p>
              </div>
            </div>

            <div className="kv-grid" style={{ marginBottom: "36px" }}>
              {BENCH_SPECS.map((spec) => (
                <div key={spec.label} className="kv-item">
                  <p className="kv-label">{spec.label}</p>
                  <p className="kv-value">{spec.value}</p>
                  <p className="kv-note">{spec.note}</p>
                </div>
              ))}
            </div>

            <div className="rule-grid-2">
              <div className="rule-cell">
                <span className="cell-num">ARCHITECTURE</span>
                <h3 className="cell-title">Station hardware &amp; protection</h3>
                <p className="body-copy">
                  Enclosed battery interface, qualified programmable source/sink,
                  protected external DC load connection, voltage/current/temperature
                  acquisition, local operator station and independent hardware
                  stop/protection. Exact supplier, instrument, connector, power
                  rating, supported protocols and operating limits depend on the
                  approved configuration.
                </p>
              </div>
              <div className="rule-cell">
                <span className="cell-num">OPERATING MODES</span>
                <h3 className="cell-title">Supervised &amp; offline modes</h3>
                <p className="body-copy">
                  Supervised charge; programmed discharge (current, power, steps
                  and rests subject to configuration); compatible external DC
                  load; and recorded/replay or model-only study. De-energised
                  exercises remain separate. Every run records timestamps,
                  setpoints, actual V/I/T, energy, events, operating mode and
                  stop reason.
                </p>
              </div>
              <div className="rule-cell">
                <span className="cell-num">DELIVERY CONCEPT</span>
                <h3 className="cell-title">Turnkey lab handover</h3>
                <p className="body-copy">
                  Proposed delivery includes workstation, selected instruments
                  and approved starter battery/load options, worksheets, sample
                  records, faculty training, acceptance tests and structured
                  data export. Existing lab instruments are integrated only
                  after interface and export review.
                </p>
              </div>
              <div className="rule-cell">
                <span className="cell-num">SAFETY BOUNDARY</span>
                <h3 className="cell-title">Local operator authority</h3>
                <p className="body-copy">
                  Local qualified protection always has final authority. There
                  is no remote or AI live-power control without separate
                  qualification and a supervised operating process. Existing
                  commercial cyclers and emulators remain complementary where
                  qualified.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Evidence and Validation */}
      <section
        id="validation"
        className="section band-porcelain rule-top"
        aria-labelledby="btx-evidence"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">Evidence &amp; validation</p>
                <h2 id="btx-evidence" className="section-heading">
                  Recorded-data workbench benchmarks—with explicit limits.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  Results below are reported from the 9 December 2026 technical
                  specification on evaluated recorded datasets. They represent
                  file-based software workbench benchmarks, not independent
                  physical hardware bench validation.
                </p>
              </div>
            </div>

            <ValidationWorkbench />

            <div
              className="split-grid"
              style={{ marginTop: "24px", alignItems: "stretch" }}
            >
              <div className="col-6">
                <div className="callout" style={{ height: "100%" }}>
                  <p className="callout-title">Known limitations reported</p>
                  <p className="body-copy" style={{ fontSize: "15px" }}>
                    MAE is mean absolute error; coverage is observed interval
                    coverage against an 80% target. On next capacity check, the
                    last measured-capacity reference achieved slightly lower MAE
                    (0.0275 Ah vs. 0.0286 Ah). Surface temperature rise interval
                    coverage was poor (38.3%). We report full results without
                    cherry-picking and do not imply universal predictive
                    accuracy.
                  </p>
                </div>
              </div>
              <div className="col-6">
                <div className="callout" style={{ height: "100%" }}>
                  <p className="callout-title">Physical validation protocol</p>
                  <p className="body-copy" style={{ fontSize: "15px" }}>
                    Physical bench validation is strictly separate from
                    file-based testing: freeze a forecast on a permitted data
                    prefix, compare against an independent later measured run,
                    and retain raw data, model version, equipment calibration
                    state and residuals for review.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Experiment Programme & Applications */}
      <section
        className="section band-white rule-top"
        aria-labelledby="btx-programme"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">Experiment programme &amp; users</p>
                <h2 id="btx-programme" className="section-heading">
                  Structured for research labs, BMS teams and universities.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  Our laboratory handbook spans live supervised, recorded/replay,
                  model-only and de-energised modes—clearly separated so
                  institutions know exactly what requires energised testing.
                </p>
              </div>
            </div>

            <div className="rule-grid-3" style={{ marginBottom: "48px" }}>
              <div className="rule-cell">
                <span className="cell-num">01 / BATTERY &amp; BMS</span>
                <h3 className="cell-title">Battery makers &amp; BMS teams</h3>
                <p className="body-copy">
                  Investigate electrothermal behaviour, inspect model residuals
                  and test candidate estimation algorithms within a defined
                  evaluation scope.
                </p>
              </div>
              <div className="rule-cell">
                <span className="cell-num">02 / EV &amp; STORAGE</span>
                <h3 className="cell-title">EV &amp; storage engineering</h3>
                <p className="body-copy">
                  Compare candidate load profiles and operating events using
                  recorded telemetry and transparent model assumptions.
                </p>
              </div>
              <div className="rule-cell">
                <span className="cell-num">03 / ACADEMIA &amp; LABS</span>
                <h3 className="cell-title">Research labs &amp; universities</h3>
                <p className="body-copy">
                  Teach repeatable experiments comparing predicted and measured
                  responses, with structured worksheets and faculty handover.
                </p>
              </div>
            </div>

            <div
              style={{
                border: "1px solid var(--pl-line)",
                background: "var(--pl-porcelain)",
                padding: "clamp(24px, 3vw, 36px)",
                borderRadius: "var(--pl-radius)",
              }}
            >
              <p
                className="mono"
                style={{
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--pl-cobalt)",
                  margin: "0 0 12px",
                }}
              >
                Laboratory activity structure
              </p>
              <p className="body-copy" style={{ maxWidth: "820px", marginBottom: "20px" }}>
                Planning references a 60-experiment handbook across live
                supervised, recorded/replay, model and de-energised modes,
                alongside a selected 50-activity teaching configuration and
                eight capstone concepts. These are not 60 live physical tests;
                exact activities and safety procedures are confirmed per quote.
              </p>
              <ul className="chip-list">
                {EXPERIMENT_THEMES.map((theme) => (
                  <li key={theme} className="chip">
                    {theme}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Conversion */}
      <section className="section band-porcelain rule-top">
        <div className="container">
          <div className="cta-band">
            <div className="col-8">
              <p className="eyebrow">Evaluate Battery Twin X</p>
              <h2 className="section-heading">
                Request a workbench demo or discuss a supervised bench setup.
              </h2>
              <p className="lead" style={{ marginTop: "16px", maxWidth: "620px" }}>
                Tell us about your cell/pack data, laboratory objectives or
                evaluation scope.
              </p>
            </div>
            <div className="col-4">
              <div className="btn-row">
                <Link
                  href="/contact?interest=battery-twin-software"
                  className="btn btn-primary"
                >
                  Request a demonstration
                </Link>
                <Link
                  href="/contact?interest=battery-twin-bench"
                  className="btn btn-secondary"
                >
                  Discuss bench setup
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
