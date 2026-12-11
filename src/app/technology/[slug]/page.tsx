import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TECHNOLOGY_PROGRAMS } from "@/data/site";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";

interface TechPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TECHNOLOGY_PROGRAMS.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: TechPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = TECHNOLOGY_PROGRAMS.find((p) => p.slug === slug);
  if (!program) return { title: "Not Found" };
  return {
    title: `${program.name} — ${program.status}`,
    description: program.subheading,
  };
}

export default async function TechnologyDetailPage({ params }: TechPageProps) {
  const { slug } = await params;
  const program = TECHNOLOGY_PROGRAMS.find((p) => p.slug === slug);
  if (!program) notFound();

  const otherPrograms = TECHNOLOGY_PROGRAMS.filter(
    (p) => p.slug !== program.slug
  );

  const stageNodes = [
    {
      code: "GATE 01",
      title: "Application scope",
      description:
        "Define target equipment interfaces, safety boundaries and measurable performance targets.",
    },
    {
      code: "GATE 02",
      title: "Prototype & evidence",
      description:
        "Validate subsystem behaviour with traceable bench or partner measurements and explicit uncertainty.",
    },
    {
      code: "GATE 03",
      title: "Partner qualification",
      description:
        "Confirm manufacturing, compliance, supplier readiness and acceptance test coverage.",
    },
    {
      code: "GATE 04",
      title: "Scoped release",
      description:
        "Move into funded customer integration only after prior engineering gates are verified.",
    },
  ];

  return (
    <>
      <section className="page-hero" aria-labelledby="tech-hero-heading">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Technology</span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{program.name}</span>
          </nav>

          <div className="split-grid split-center">
            <div className="col-7">
              <div style={{ marginBottom: "18px" }}>
                <span
                  className={`status-tag${
                    program.status === "Research programme"
                      ? " status-tag--research"
                      : ""
                  }`}
                >
                  {program.status}
                </span>
              </div>
              <p className="eyebrow">
                Technology development · {program.index}
              </p>
              <h1 id="tech-hero-heading" className="display-page">
                {program.headline}
              </h1>
              <p className="lead" style={{ marginTop: "22px", maxWidth: "620px" }}>
                {program.subheading}
              </p>
              <div className="btn-row" style={{ marginTop: "32px" }}>
                <Link
                  href={`/contact?interest=${program.interestKey}`}
                  className="btn btn-primary"
                >
                  {program.ctaLabel}
                </Link>
              </div>
            </div>
            <div className="col-5">
              <aside className="hero-spec-panel" aria-label="Programme status ledger">
                <div className="hero-spec-panel-head">
                  <span>Programme Ledger</span>
                  <span>REF {program.index}</span>
                </div>
                <div className="hero-spec-row">
                  <span className="hero-spec-key">Programme</span>
                  <span className="hero-spec-val">{program.name}</span>
                </div>
                <div className="hero-spec-row">
                  <span className="hero-spec-key">Current Status</span>
                  <span className="hero-spec-val">{program.status}</span>
                </div>
                <div className="hero-spec-row">
                  <span className="hero-spec-key">Engagement Mode</span>
                  <span className="hero-spec-val">
                    Application scoping, prototype evidence review and partner qualification.
                  </span>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section className="section band-white">
        <div className="container">
          <div className="split-grid">
            <div className="col-7">
              <p className="eyebrow">Programme scope</p>
              <h2 className="section-heading" style={{ marginBottom: "28px" }}>
                Current technical focus.
              </h2>
              <ul className="spec-list">
                {program.scopePoints.map((point, idx) => (
                  <li key={idx}>
                    <span className="spec-marker">0{idx + 1}</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-5">
              <div className="callout">
                <p className="callout-title">
                  Maturity &amp; claim boundaries ({program.status})
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {program.boundaries.map((boundary, idx) => (
                    <p
                      key={idx}
                      className="body-copy"
                      style={{ fontSize: "15px" }}
                    >
                      {boundary}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section band-porcelain rule-top">
        <div className="container">
          <ArchitectureDiagram
            title={`${program.name} — Staged Development Governance`}
            nodes={stageNodes}
            safetyTag="STATUS TRANSPARENCY"
            safetyNote="Visuals and commercial catalogue specs are published only once authentic hardware or verified experimental data are approved."
            variant="light"
          />
        </div>
      </section>

      <section className="section band-white rule-top">
        <div className="container">
          <p className="eyebrow">Other development programmes</p>
          <div className="rule-grid-4" style={{ marginTop: "16px" }}>
            {otherPrograms.map((item) => (
              <div key={item.slug} className="rule-cell">
                <span className="cell-num">{item.index}</span>
                <h3 className="cell-title">{item.name}</h3>
                <span
                  className={`status-tag${
                    item.status === "Research programme"
                      ? " status-tag--research"
                      : ""
                  }`}
                  style={{ alignSelf: "flex-start" }}
                >
                  {item.status}
                </span>
                <p className="body-copy" style={{ fontSize: "14.5px" }}>
                  {item.summary}
                </p>
                <Link href={item.href} className="text-link">
                  <span>View programme</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
