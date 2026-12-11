import type { Metadata } from "next";
import Link from "next/link";
import { CUSTOMER_PLAN, SITE_META } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About PlantLens",
  description:
    "PlantLens Technologies Private Limited develops embedded electronics and engineering intelligence for equipment makers and research teams.",
};

const PRINCIPLES = [
  {
    num: "01",
    title: "Fabless design ownership",
    copy: "PlantLens develops electronics architecture, released BOMs, firmware and production test fixtures, partnering with qualified contract manufacturers for production runs.",
  },
  {
    num: "02",
    title: "Qualification before scale",
    copy: "Every OEM engagement progresses through defined requirements, paid evaluation, first-article qualification and traceable change control before repeat lots.",
  },
  {
    num: "03",
    title: "Data & provenance discipline",
    copy: "We separate simulated outputs, recorded datasets and physical bench measurements—always stating uncertainty, baselines and operating boundaries.",
  },
  {
    num: "04",
    title: "Local safety authority",
    copy: "Qualified local controls, hardware interlocks and human engineering review remain in charge across industrial diagnostics and battery testing.",
  },
];

export default function CompanyPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="company-hero-heading">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Company</span>
          </nav>
          <div className="split-grid split-center">
            <div className="col-7">
              <p className="eyebrow">About PlantLens</p>
              <h1 id="company-hero-heading" className="display-page">
                The physical world. Intelligently engineered.
              </h1>
              <p className="lead" style={{ marginTop: "22px", maxWidth: "620px" }}>
                {SITE_META.companyLegal} is building embedded electronics and
                engineering intelligence for equipment makers and research
                teams.
              </p>
            </div>
            <div className="col-5">
              <aside className="hero-spec-panel" aria-label="Company profile">
                <div className="hero-spec-panel-head">
                  <span>Company Profile</span>
                  <span>{SITE_META.signature}</span>
                </div>
                <div className="hero-spec-row">
                  <span className="hero-spec-key">Legal Entity</span>
                  <span className="hero-spec-val">{SITE_META.companyLegal}</span>
                </div>
                <div className="hero-spec-row">
                  <span className="hero-spec-key">Operating Model</span>
                  <span className="hero-spec-val">
                    Fabless embedded electronics design, firmware ownership and partner contract manufacturing.
                  </span>
                </div>
                <div className="hero-spec-row">
                  <span className="hero-spec-key">Core Focus</span>
                  <span className="hero-spec-val">
                    OEM controllers, read-only industrial diagnostics and Battery Twin X modelling &amp; lab validation.
                  </span>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section className="section band-white" aria-labelledby="company-approach">
        <div className="container">
          <Reveal>
            <div className="split-grid">
              <div className="col-5">
                <p className="eyebrow">Our approach</p>
                <h2 id="company-approach" className="section-heading">
                  Better physical systems begin with better evidence.
                </h2>
              </div>
              <div className="col-7">
                <div className="reading" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <p className="body-copy">
                    Our approach is straightforward: define the application and
                    its real operating constraints, develop reusable embedded
                    and analytical technology, validate the result against
                    measurable acceptance criteria and qualify integration with
                    the appropriate manufacturing or laboratory partner.
                  </p>
                  <p className="body-copy">
                    Across embedded OEM controllers, read-only industrial
                    intelligence and Battery Twin X, we focus on equipment
                    makers, engineering leads, maintenance teams and university
                    laboratories who value traceable evidence over marketing
                    promises.
                  </p>
                  <p className="body-copy">
                    PlantLens is an independent engineering company focused on
                    fabless embedded electronics and physical-system
                    intelligence. We publish technical details only where scoped
                    and verified.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="section band-porcelain rule-top"
        aria-labelledby="company-principles"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">Operating principles</p>
                <h2 id="company-principles" className="section-heading">
                  Built for qualification, not shortcuts.
                </h2>
              </div>
              <div className="section-head-copy">
                <p className="body-copy">
                  How we structure hardware ownership, test traceability and
                  engineering accountability.
                </p>
              </div>
            </div>

            <div className="rule-grid-2">
              {PRINCIPLES.map((item) => (
                <div key={item.num} className="rule-cell">
                  <span className="cell-num">{item.num}</span>
                  <h3 className="cell-title">{item.title}</h3>
                  <p className="body-copy">{item.copy}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="section band-white rule-top"
        aria-labelledby="company-process"
      >
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head-title">
                <p className="eyebrow">Engagement model</p>
                <h2 id="company-process" className="section-heading">
                  Three gates from first discussion to integration.
                </h2>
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

            <div style={{ marginTop: "48px" }}>
              <Link href="/contact" className="btn btn-primary">
                Discuss your application
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
