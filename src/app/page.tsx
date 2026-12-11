import type { Metadata } from "next";
import Link from "next/link";
import {
  buildSrcSet,
  getDefaultSrc,
  SITE_ASSETS,
} from "@/data/assets";
import {
  CUSTOMER_PLAN,
  INDUSTRIES,
  PRODUCTS,
  SITE_META,
  TECHNOLOGY_PROGRAMS,
} from "@/data/site";
import { ConceptFigure } from "@/components/ConceptFigure";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { Reveal } from "@/components/Reveal";
import { ValidationWorkbench } from "@/components/ValidationWorkbench";

export const metadata: Metadata = {
  title: SITE_META.defaultTitle,
  description: SITE_META.defaultDescription,
};

const SYSTEM_FLOW_NODES = [
  {
    code: "STAGE 01",
    title: "Physical systems",
    description:
      "Motors, pumps, power assemblies, battery packs and industrial machinery operating under real electrical and thermal loads.",
  },
  {
    code: "STAGE 02",
    title: "Embedded sensing & control",
    description:
      "Application-specific controllers, read-only acquisition hardware and deterministic embedded firmware built for qualification.",
  },
  {
    code: "STAGE 03",
    title: "Evidence & modelling",
    description:
      "Timestamped records, baseline comparisons and calibrated electrothermal models with explicit provenance and uncertainty.",
  },
  {
    code: "STAGE 04",
    title: "Engineering decisions",
    description:
      "Repeatable validation, root-cause clarity and a defined path from technical evaluation to first-article integration.",
  },
];

const EVIDENCE_PILLARS = [
  {
    num: "01",
    title: "Design ownership",
    copy: "Define the design files, firmware, test requirements and ownership terms for each project before development begins.",
  },
  {
    num: "02",
    title: "Test traceability",
    copy: "Hardware revisions, firmware versions, fixture records, datasets and acceptance checks are linked so every engineering result remains reproducible.",
  },
  {
    num: "03",
    title: "Measured vs. model",
    copy: "Simulated predictions, recorded files and physical bench runs are kept strictly separate and compared transparently, including where models underperform.",
  },
  {
    num: "04",
    title: "Staged qualification",
    copy: "Engagements move through scoped technical evaluation, agreed acceptance criteria and first-article review rather than open-ended guesswork.",
  },
];

export default function HomePage() {
  const heroAsset = SITE_ASSETS["01-home-hero"];

  return (
    <>
      {/* 1. Hero */}
      <section className="hero" aria-labelledby="home-hero-heading">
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
            <p className="eyebrow">PlantLens · Industrial engineering</p>
            <h1 id="home-hero-heading" className="display-hero">
              One motor.
              <br />
              Five signals.
            </h1>
            <p className="lead">
              See how speed, vibration, temperature, current and voltage
              fit together in our motor digital twin. We also develop
              embedded electronics and study battery behaviour.
            </p>
            <div className="btn-row">
              <Link href="/products/industrial-intelligence" className="btn btn-primary">
                Explore the motor twin
              </Link>
              <Link href="/products" className="btn btn-secondary">
                Explore products
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-concept-note">
          Concept illustration · Illustrative engineering environment
        </div>
      </section>

      {/* Hero Precision Coordinate Strip */}
      <div className="spec-strip" role="region" aria-label="PlantLens engineering scope summary">
        <div className="container">
          <div className="spec-strip-grid">
            <Link href="/products/embedded" className="spec-strip-item">
              <span className="spec-strip-code">01 / EMBEDDED OEM</span>
              <span className="spec-strip-val">Fabless Design-In Electronics</span>
            </Link>
            <Link href="/products/industrial-intelligence" className="spec-strip-item">
              <span className="spec-strip-code">02 / INDUSTRIAL</span>
              <span className="spec-strip-val">Working motor digital twin</span>
            </Link>
            <Link href="/products/battery-twin#validation" className="spec-strip-item">
              <span className="spec-strip-code">03 / BATTERY TWIN X</span>
              <span className="spec-strip-val">9 Dec 2026 Recorded Benchmarks</span>
            </Link>
            <Link href="/company" className="spec-strip-item">
              <span className="spec-strip-code">04 / SAFETY PRINCIPLE</span>
              <span className="spec-strip-val">Local Hardware Interlocks First</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Problem */}
      <section className="section band-white" aria-labelledby="problem-heading">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">The engineering challenge</p>
                <h2 id="problem-heading" className="section-heading">
                  Complexity shouldn&rsquo;t compromise reliability.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  Disconnected engineering tools, incomplete system data and
                  costly redesigns make it difficult to develop reliable
                  equipment. PlantLens brings embedded electronics, system
                  understanding and evidence-driven engineering into a coherent
                  workflow.
                </p>
              </div>
            </div>

            <div className="rule-grid-3">
              <div className="rule-cell">
                <span className="cell-num">01 / EXTERNAL</span>
                <h3 className="cell-title">Fragmented system evidence</h3>
                <p className="body-copy">
                  Hardware logs, bench measurements and design models often live
                  in disconnected files, making fault investigation and variant
                  qualification slow.
                </p>
              </div>
              <div className="rule-cell">
                <span className="cell-num">02 / INTERNAL</span>
                <h3 className="cell-title">Integration uncertainty</h3>
                <p className="body-copy">
                  Equipment teams need clear interfaces, repeatable test
                  fixtures and visible assumptions before committing a design to
                  production or commissioning.
                </p>
              </div>
              <div className="rule-cell">
                <span className="cell-num">03 / PRINCIPLE</span>
                <h3 className="cell-title">Evidence over guesswork</h3>
                <p className="body-copy">
                  Engineers deserve traceable data, calibrated models and
                  explicit limits—not black-box claims or unverified
                  extrapolations.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Product Portfolio */}
      <section
        className="section band-porcelain rule-top"
        aria-labelledby="portfolio-heading"
      >
        <div className="container">
          <div className="section-head">
            <div className="section-head-title">
              <p className="eyebrow">Product portfolio</p>
              <h2 id="portfolio-heading" className="section-heading">
                Built for the challenges that matter.
              </h2>
            </div>
            <div className="section-head-copy">
              <p className="body-copy">
                Three focused development lines built around real equipment
                integration, machine diagnostics and battery validation—each
                starting from a defined problem and scoped evaluation.
              </p>
            </div>
          </div>

          <div className="product-list">
            {PRODUCTS.map((product) => (
              <Reveal key={product.slug}>
                <article className="product-row">
                  <div className="product-row-meta">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        flexWrap: "wrap",
                      }}
                    >
                      <span className="product-index">{product.index}</span>
                      <span className="status-tag">{product.status}</span>
                    </div>
                    <h3 className="product-title">{product.name}</h3>
                    <p className="product-tagline">{product.tagline}</p>
                    <p className="body-copy">{product.summary}</p>
                    <div style={{ paddingTop: "6px" }}>
                      <Link href={product.href} className="text-link">
                        <span>{product.ctaLabel}</span>
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </div>
                  </div>
                  <div className="product-row-media">
                    <ConceptFigure
                      assetId={product.assetId}
                      sizes="(max-width: 1080px) 100vw, 48vw"
                    />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Industries */}
      <section
        className="section band-white rule-top"
        aria-labelledby="industries-heading"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">Application domains</p>
                <h2 id="industries-heading" className="section-heading">
                  Technology for the real world.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  Our architecture targets defined engineering applications
                  across industrial machinery, mobility, electrification and
                  laboratory teaching—scoped around real operating constraints.
                </p>
              </div>
            </div>

            <div style={{ marginBottom: "clamp(36px, 4.5vw, 56px)" }}>
              <ConceptFigure
                assetId="10-industry-future"
                sizes="100vw"
                caption="Concept illustration — illustrative manufacturing hall at dusk; not a PlantLens-owned facility."
              />
            </div>

            <div className="rule-grid-4">
              {INDUSTRIES.map((industry) => (
                <div key={industry.slug} className="rule-cell">
                  <span className="cell-num">{industry.index}</span>
                  <h3 className="cell-title">{industry.name}</h3>
                  <p className="body-copy" style={{ fontSize: "15.5px" }}>
                    {industry.summary}
                  </p>
                  <div style={{ marginTop: "auto", paddingTop: "10px" }}>
                    <Link href={industry.href} className="text-link">
                      <span>View scope</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Customer Plan */}
      <section
        className="section band-porcelain rule-top"
        aria-labelledby="plan-heading"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">How we work</p>
                <h2 id="plan-heading" className="section-heading">
                  From application to integration.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  Every engagement follows a clear, auditable path—so technical
                  owners know the scope, required evidence and acceptance
                  criteria at each gate.
                </p>
              </div>
            </div>

            <div className="rule-grid-3">
              {CUSTOMER_PLAN.map((phase) => (
                <div key={phase.step} className="rule-cell">
                  <span className="cell-num">STEP {phase.step}</span>
                  <h3 className="cell-title">{phase.title}</h3>
                  <p className="body-copy">{phase.description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Differentiation (Single Dark Editorial Band) */}
      <section
        className="section band-midnight rule-top"
        aria-labelledby="differentiation-heading"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">System architecture</p>
                <h2 id="differentiation-heading" className="section-heading">
                  Where hardware meets intelligence.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  We connect physical equipment, deterministic embedded
                  electronics and calibrated modelling without surrendering
                  local control or safety authority.
                </p>
              </div>
            </div>

            <ArchitectureDiagram
              title="PlantLens Physical-to-Evidence Signal Path"
              nodes={SYSTEM_FLOW_NODES}
              safetyTag="LOCAL SAFETY AUTHORITY"
              safetyNote="Existing qualified equipment protection, emergency stops and human engineering review remain in charge at every operating stage."
              variant="dark"
            />
          </Reveal>
        </div>
      </section>

      {/* 7. Trust / Evidence */}
      <section
        className="section band-white rule-top"
        aria-labelledby="trust-heading"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">Trust through rigor</p>
                <h2 id="trust-heading" className="section-heading">
                  Designed around evidence.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  We do not publish synthetic case studies or unverified
                  performance guarantees. Technical proof is shared in context
                  with test conditions, baselines and known limitations.
                </p>
              </div>
            </div>

            <div className="rule-grid-4">
              {EVIDENCE_PILLARS.map((pillar) => (
                <div key={pillar.num} className="rule-cell">
                  <span className="cell-num">{pillar.num}</span>
                  <h3 className="cell-title">{pillar.title}</h3>
                  <p className="body-copy" style={{ fontSize: "15.5px" }}>
                    {pillar.copy}
                  </p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "40px" }}>
              <ValidationWorkbench compact />
            </div>

            <div className="callout" style={{ marginTop: "32px" }}>
              <p className="callout-title">Technical evaluations</p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                }}
              >
                <p className="body-copy" style={{ maxWidth: "700px" }}>
                  Want to review Battery Twin X recorded-data workbench results
                  or scope an OEM or machine diagnostics evaluation?
                </p>
                <Link href="/contact" className="text-link">
                  <span>Discuss a scoped technical evaluation</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Technology Development */}
      <section
        className="section band-porcelain rule-top"
        aria-labelledby="technology-heading"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">Technology development</p>
                <h2 id="technology-heading" className="section-heading">
                  Engineering beyond today.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  Alongside our three core commercial priorities, PlantLens
                  advances staged development and research programmes—each
                  explicitly scoped by maturity gate.
                </p>
              </div>
            </div>

            <div className="tech-grid">
              {TECHNOLOGY_PROGRAMS.slice(0, 4).map((tech) => (
                <Link key={tech.slug} href={tech.href} className="tech-card">
                  <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    <div className="tech-card-head">
                      <span className="mono" style={{ fontSize: "12px", color: "var(--pl-cobalt)" }}>
                        {tech.index}
                      </span>
                      <span
                        className={`status-tag${
                          tech.status === "Research programme"
                            ? " status-tag--research"
                            : ""
                        }`}
                      >
                        {tech.status}
                      </span>
                    </div>
                    <h3 className="subhead">{tech.name}</h3>
                    <p className="body-copy" style={{ fontSize: "15.5px" }}>
                      {tech.summary}
                    </p>
                  </div>
                  <span className="text-link">
                    <span>Review programme scope</span>
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </Link>
              ))}
            </div>

            <div
              style={{
                marginTop: "20px",
                padding: "20px 28px",
                background: "var(--pl-white)",
                border: "1px solid var(--pl-line)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
                <span className="status-tag status-tag--research">
                  Research programme
                </span>
                <span style={{ fontWeight: 600 }}>Research &amp; Development</span>
                <span className="body-copy" style={{ fontSize: "15px" }}>
                  Staged research in physical intelligence, embedded computing, power and supervised laboratories.
                </span>
              </div>
              <Link href="/technology/research" className="text-link">
                <span>Explore R&amp;D</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Conversion */}
      <section
        className="section band-white rule-top"
        aria-labelledby="conversion-heading"
      >
        <div className="container">
          <div className="cta-band">
            <div className="col-8">
              <p className="eyebrow">Next step</p>
              <h2 id="conversion-heading" className="section-heading">
                What are you building next?
              </h2>
              <p className="lead" style={{ marginTop: "18px", maxWidth: "640px" }}>
                Tell us about your engineering challenge, operating conditions
                and project objectives. We will review the scope and identify an
                appropriate technical next step.
              </p>
            </div>
            <div className="col-4" style={{ display: "flex", justifyContent: "flex-start" }}>
              <Link href="/contact" className="btn btn-primary">
                Discuss your application
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
