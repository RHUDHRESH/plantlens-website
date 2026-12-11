import type { Metadata } from "next";
import Link from "next/link";
import { ConceptFigure } from "@/components/ConceptFigure";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Industrial Intelligence",
  description:
    "Read-only machine operating evidence, timestamped event history and structured diagnostic workflows for motors, pumps and industrial equipment.",
};

const SCOPE_ITEMS = [
  {
    code: "01",
    title: "Read-only motor & pump monitoring",
    detail:
      "Non-invasive signal acquisition designed to observe machine behaviour without altering existing control loops or safety wiring.",
  },
  {
    code: "02",
    title: "Multi-channel timestamped capture",
    detail:
      "Synchronised voltage, current, speed, vibration and temperature records where supported by the machine and sensing configuration.",
  },
  {
    code: "03",
    title: "Event history & local buffering",
    detail:
      "Reliable local recording of operating transitions and fault episodes so intermittent behaviour is not lost between inspections.",
  },
  {
    code: "04",
    title: "Baseline comparison & diagnostic review",
    detail:
      "Compare current machine runs against recorded healthy baselines to support structured root-cause investigation and maintenance evidence.",
  },
];

const ADJACENT_AREAS = [
  {
    num: "A1",
    title: "Line commissioning assurance",
    copy: "Structured acquisition checks during equipment bring-up to document electrical and mechanical baselines before handover.",
  },
  {
    num: "A2",
    title: "Evidence-linked maintenance",
    copy: "Attach recorded machine waveforms and operating logs directly to maintenance findings rather than relying on verbal fault notes.",
  },
  {
    num: "A3",
    title: "Battery, robot & fleet diagnostics",
    copy: "Adjacent development areas extending read-only event recording and baseline review to mobile and electrified fleets as evaluations mature.",
  },
];

export default function IndustrialIntelligencePage() {
  return (
    <>
      <section
        className="page-hero"
        aria-labelledby="industrial-hero-heading"
      >
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/products">Products</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Industrial Intelligence</span>
          </nav>

          <div className="split-grid split-center">
            <div className="col-6">
              <div style={{ marginBottom: "18px" }}>
                <span className="status-tag">
                  Motor demonstration · Industrial diagnostics
                </span>
              </div>
              <p className="eyebrow">Industrial intelligence</p>
              <h1 id="industrial-hero-heading" className="display-page">
                A working motor digital twin.
              </h1>
              <p className="lead" style={{ marginTop: "20px" }}>
                Our demonstration uses a three-phase motor and a variable
                frequency drive. Ask to see how speed, current, voltage,
                temperature and vibration relate during a run.
              </p>
              <div className="btn-row" style={{ marginTop: "30px" }}>
                <Link
                  href="/contact?interest=industrial-intelligence"
                  className="btn btn-primary"
                >
                  Request a motor demo
                </Link>
              </div>
            </div>
            <div className="col-6">
              <ConceptFigure
                assetId="03-industrial-diagnostics"
                sizes="(max-width: 1080px) 100vw, 48vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Safety Authority */}
      <section className="section band-white" aria-labelledby="ind-problem">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">Why evidence matters</p>
                <h2 id="ind-problem" className="section-heading">
                  What changes when motor speed changes?
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  Incomplete fault history and disconnected signals make
                  root-cause investigation difficult. We begin with reliable
                  timestamps, channel quality, local buffering, event history
                  and simple baselines—introducing advanced analytics only where
                  measured utility is proven.
                </p>
              </div>
            </div>

            <div className="split-grid split-center">
              <div className="col-7">
                <ul className="spec-list">
                  {SCOPE_ITEMS.map((item) => (
                    <li key={item.code}>
                      <span className="spec-marker">{item.code}</span>
                      <div>
                        <strong style={{ display: "block", marginBottom: "4px" }}>
                          {item.title}
                        </strong>
                        <span className="body-copy" style={{ fontSize: "15.5px" }}>
                          {item.detail}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-5">
                <ConceptFigure
                  assetId="11-motor-closeup"
                  sizes="(max-width: 1080px) 100vw, 40vw"
                />
              </div>
            </div>

            <div className="callout" style={{ marginTop: "40px" }}>
              <p className="callout-title">Control &amp; claim boundaries</p>
              <p className="body-copy" style={{ fontSize: "15.5px" }}>
                Existing qualified control and protection systems always remain
                in charge of machine operation and trip authority. PlantLens
                does not claim validated predictive fault accuracy or guaranteed
                uptime; internal 1 HP AC motor/VFD rig trials serve as a
                feasibility reference, not field validation.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visual detail + Adjacent areas */}
      <section
        className="section band-porcelain rule-top"
        aria-labelledby="ind-adjacent"
      >
        <div className="container">
          <Reveal>
            <div style={{ marginBottom: "clamp(40px, 5vw, 60px)" }}>
              <ConceptFigure
                assetId="05-industrial-pump-detail"
                sizes="100vw"
              />
            </div>

            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">Development expansion</p>
                <h2 id="ind-adjacent" className="section-heading">
                  Adjacent diagnostic workflows.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  Building from motor and pump monitoring into structured
                  commissioning and broader equipment diagnostics under scoped
                  evaluations.
                </p>
              </div>
            </div>

            <div className="rule-grid-3">
              {ADJACENT_AREAS.map((area) => (
                <div key={area.num} className="rule-cell">
                  <span className="cell-num">{area.num}</span>
                  <h3 className="cell-title">{area.title}</h3>
                  <p className="body-copy">{area.copy}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section band-white rule-top">
        <div className="container">
          <div className="cta-band">
            <div className="col-8">
              <p className="eyebrow">Scoped evaluation</p>
              <h2 className="section-heading">
                Want clearer operating evidence from your machinery?
              </h2>
              <p className="lead" style={{ marginTop: "16px", maxWidth: "620px" }}>
                Share your motor, pump or equipment setup and the events you
                need to investigate.
              </p>
            </div>
            <div className="col-4">
              <Link
                href="/contact?interest=industrial-intelligence"
                className="btn btn-primary"
              >
                Discuss your equipment
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
