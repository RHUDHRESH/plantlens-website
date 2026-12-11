import type { Metadata } from "next";
import Link from "next/link";
import { buildSrcSet, getDefaultSrc, SITE_ASSETS } from "@/data/assets";
import { ConceptFigure } from "@/components/ConceptFigure";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Embedded OEM",
  description:
    "Reusable electronic subsystems, embedded firmware and end-of-line validation workflows designed for OEM equipment integration.",
};

const CAPABILITIES = [
  {
    code: "01",
    title: "Low-voltage control boards",
    detail:
      "Application-specific control PCBs designed with released BOMs, component traceability and disciplined change control.",
  },
  {
    code: "02",
    title: "Sensing & DAQ modules",
    detail:
      "Signal conditioning, analog/digital acquisition and sensor interface electronics scoped to your machine signals.",
  },
  {
    code: "03",
    title: "Embedded firmware",
    detail:
      "Deterministic control and acquisition firmware with version traceability, clean hardware abstraction and maintainability.",
  },
  {
    code: "04",
    title: "Communications interfaces",
    detail:
      "Industrial serial, fieldbus and gateway interfaces engineered around your existing panel or host architecture.",
  },
  {
    code: "05",
    title: "End-of-line validation fixtures",
    detail:
      "Production test fixtures and automated acceptance checklists to verify boards before shipment and field integration.",
  },
];

const PLAN_STEPS = [
  {
    step: "01",
    title: "Define the machine interface",
    description:
      "Review electrical interfaces, operating conditions, mechanical enclosure constraints and compliance targets for the equipment.",
  },
  {
    step: "02",
    title: "Paid design-in evaluation",
    description:
      "Agree on deliverables, prototype hardware, firmware scope and explicit acceptance criteria before committing to tooling or lots.",
  },
  {
    step: "03",
    title: "First article & production readiness",
    description:
      "Qualify the first-article assembly, validate end-of-line test coverage and transition to repeat production lots via qualified contract partners.",
  },
];

export default function EmbeddedOemPage() {
  const heroAsset = SITE_ASSETS["07-embedded-hero"];

  return (
    <>
      <section className="hero" aria-labelledby="embedded-hero-heading">
        <div className="hero-bg" aria-hidden="true">
          <img
            src={getDefaultSrc(heroAsset)}
            srcSet={buildSrcSet(heroAsset)}
            sizes="100vw"
            width={heroAsset.width}
            height={heroAsset.height}
            alt=""
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            style={{ objectPosition: heroAsset.objectPosition }}
          />
          <div className="hero-scrim" />
        </div>

        <div className="container">
          <div className="hero-content">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/products">Products</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Embedded OEM</span>
            </nav>
            <div style={{ marginBottom: "18px" }}>
              <span className="status-tag">
                In development · Fabless OEM design-in
              </span>
            </div>
            <p className="eyebrow">Embedded OEM</p>
            <h1 id="embedded-hero-heading" className="display-page">
              Build intelligence into your next product.
            </h1>
            <p className="lead">
              Reusable electronic subsystems, firmware and validation workflows
              designed for OEM integration.
            </p>
            <div className="btn-row">
              <Link
                href="/contact?interest=embedded-oem"
                className="btn btn-primary"
              >
                Discuss an OEM integration
              </Link>
              <a href="#capabilities" className="btn btn-secondary">
                Review capabilities
              </a>
            </div>
          </div>
        </div>

        <div className="hero-concept-note">
          Concept illustration · Representative controller concept
        </div>
      </section>

      {/* Problem & Operating Model */}
      <section className="section band-white" aria-labelledby="embedded-problem">
        <div className="container">
          <Reveal>
            <div className="split-grid split-center">
              <div className="col-6">
                <p className="eyebrow">The OEM challenge</p>
                <h2 id="embedded-problem" className="section-heading">
                  Reduce board churn across equipment variants.
                </h2>
                <p className="body-copy" style={{ marginTop: "20px" }}>
                  Repeated board redesigns, fragmented firmware and qualification
                  overhead can delay new equipment variants and strain
                  engineering teams.
                </p>
                <p className="body-copy" style={{ marginTop: "16px" }}>
                  PlantLens operates as a fabless embedded electronics OEM: we
                  develop the circuit design, released BOM, firmware and
                  production test requirements; qualified contract partners
                  manufacture; and your equipment team qualifies final system
                  integration.
                </p>
                <div className="callout" style={{ marginTop: "28px" }}>
                  <p className="callout-title">First scoped application</p>
                  <p className="body-copy" style={{ fontSize: "15px" }}>
                    Low-voltage controller architecture for an existing pump
                    starter panel, extending cleanly to machine builders,
                    robotics, EV and battery equipment OEMs. No fixed electrical
                    or environmental rating is claimed prior to product release
                    and qualification.
                  </p>
                </div>
              </div>
              <div className="col-6">
                <ConceptFigure
                  assetId="02-embedded-exploded"
                  sizes="(max-width: 1080px) 100vw, 48vw"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Capabilities */}
      <section
        id="capabilities"
        className="section band-porcelain rule-top"
        aria-labelledby="embedded-capabilities"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">Capabilities under development</p>
                <h2 id="embedded-capabilities" className="section-heading">
                  Engineered for repeatability and handover.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  Every subsystem is built with serial traceability, approved
                  parts lists, firmware version control and end-of-line test
                  coverage from the first evaluation unit.
                </p>
              </div>
            </div>

            <div className="split-grid split-center">
              <div className="col-7">
                <ul className="spec-list">
                  {CAPABILITIES.map((item) => (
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
                  assetId="06-embedded-studio"
                  sizes="(max-width: 1080px) 100vw, 40vw"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Integration Plan (Dark editorial band) */}
      <section
        className="section band-midnight rule-top"
        aria-labelledby="embedded-plan"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">Design-in path</p>
                <h2 id="embedded-plan" className="section-heading">
                  From interface definition to qualified lots.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  Clear commercial and engineering gates keep risk bounded for
                  both OEM product teams and manufacturing partners.
                </p>
              </div>
            </div>

            <div className="rule-grid-3">
              {PLAN_STEPS.map((phase) => (
                <div key={phase.step} className="rule-cell">
                  <span className="cell-num">GATE {phase.step}</span>
                  <h3 className="cell-title">{phase.title}</h3>
                  <p className="body-copy">{phase.description}</p>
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
              <p className="eyebrow">Start an evaluation</p>
              <h2 className="section-heading">
                Planning an embedded controller or sensing subsystem?
              </h2>
              <p className="lead" style={{ marginTop: "16px", maxWidth: "620px" }}>
                Share your equipment interface requirements and operating
                conditions to scope a design-in evaluation.
              </p>
            </div>
            <div className="col-4">
              <Link
                href="/contact?interest=embedded-oem"
                className="btn btn-primary"
              >
                Discuss an OEM integration
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
