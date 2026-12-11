import type { Metadata } from "next";
import Link from "next/link";
import { CUSTOMER_PLAN, SITE_META } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About PlantLens",
  description:
    "PlantLens develops embedded electronics and engineering intelligence for equipment makers and research teams.",
};

const PRINCIPLES = [
  {
    num: "01",
    title: "Define the question",
    copy: "Start with an observation, such as a rise in motor temperature. Identify the operating conditions that could explain it.",
  },
  {
    num: "02",
    title: "Choose the measurements",
    copy: "Decide which signals to record together, how often to sample them and which units to use.",
  },
  {
    num: "03",
    title: "Check the model",
    copy: "Compare model outputs with measurements from a separate run. Record where they differ and under what conditions.",
  },
  {
    num: "04",
    title: "State the limits",
    copy: "Identify which conclusions the measurements support and what another test would need to establish.",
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
                Engineering grounded in measurement.
              </h1>
              <p className="lead" style={{ marginTop: "22px", maxWidth: "620px" }}>
                PlantLens is an engineering startup developing digital twins
                and embedded electronics for equipment makers and research teams.
              </p>
            </div>
            <div className="col-5">
              <aside className="hero-spec-panel" aria-label="Company profile">
                <div className="hero-spec-panel-head">
                  <span>Company Profile</span>
                  <span>{SITE_META.signature}</span>
                </div>
                <div className="hero-spec-row">
                  <span className="hero-spec-key">Supported by</span>
                  <span className="hero-spec-val">SPARK Incubation Centre</span>
                </div>
                <div className="hero-spec-row">
                  <span className="hero-spec-key">Working system</span>
                  <span className="hero-spec-val">
                    Motor digital twin
                  </span>
                </div>
                <div className="hero-spec-row">
                  <span className="hero-spec-key">Development areas</span>
                  <span className="hero-spec-val">
                    Embedded electronics, industrial diagnostics and battery modelling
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
                  What can a motor tell us?
                </h2>
              </div>
              <div className="col-7">
                <div className="reading" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <p className="body-copy">
                    When a motor warms up, what else changed? Comparing motor
                    speed, current and vibration over the same period gives an
                    engineer a starting point for investigating the change.
                  </p>
                  <p className="body-copy">
                    We have a working motor digital twin and access to shared
                    laboratory equipment for electronics testing, PCB assembly
                    and surface-mount prototyping.
                  </p>
                  <p className="body-copy">
                    <Link href="/products/industrial-intelligence">Explore the motor demonstration →</Link>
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
                  How to evaluate a motor model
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
                  How an evaluation works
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
