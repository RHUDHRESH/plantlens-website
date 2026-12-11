import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INDUSTRIES, PRODUCTS } from "@/data/site";

interface IndustryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRIES.find((i) => i.slug === slug);
  if (!industry) return { title: "Not Found" };
  return {
    title: `${industry.name} — Applications`,
    description: industry.summary,
  };
}

export default async function IndustryDetailPage({
  params,
}: IndustryPageProps) {
  const { slug } = await params;
  const industry = INDUSTRIES.find((i) => i.slug === slug);
  if (!industry) notFound();

  return (
    <>
      <section className="page-hero" aria-labelledby="industry-hero-heading">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Applications</span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{industry.name}</span>
          </nav>

          <div className="split-grid split-center">
            <div className="col-7">
              <p className="eyebrow">Application domain · {industry.index}</p>
              <h1 id="industry-hero-heading" className="display-page">
                {industry.headline}
              </h1>
              <p className="lead" style={{ marginTop: "20px", maxWidth: "600px" }}>
                {industry.summary}
              </p>
              <div className="btn-row" style={{ marginTop: "32px" }}>
                <Link
                  href={`/contact?interest=${industry.interestKey}`}
                  className="btn btn-primary"
                >
                  {industry.ctaLabel}
                </Link>
              </div>
            </div>
            <div className="col-5">
              <aside className="hero-spec-panel" aria-label="Domain overview">
                <div className="hero-spec-panel-head">
                  <span>Application Domain</span>
                  <span>SECTOR {industry.index}</span>
                </div>
                <div className="hero-spec-row">
                  <span className="hero-spec-key">Domain</span>
                  <span className="hero-spec-val">{industry.name}</span>
                </div>
                <div className="hero-spec-row">
                  <span className="hero-spec-key">Qualification Policy</span>
                  <span className="hero-spec-val">{industry.note}</span>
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
              <p className="eyebrow">Targeted applications</p>
              <h2 className="section-heading" style={{ marginBottom: "28px" }}>
                Where PlantLens technologies apply.
              </h2>
              <ul className="spec-list">
                {industry.applications.map((item, idx) => (
                  <li key={idx}>
                    <span className="spec-marker">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-5">
              <div className="callout">
                <p className="callout-title">Qualification boundary</p>
                <p className="body-copy" style={{ fontSize: "15.5px" }}>
                  {industry.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section band-porcelain rule-top">
        <div className="container">
          <p className="eyebrow">Core product lines</p>
          <div className="rule-grid-3" style={{ marginTop: "16px" }}>
            {PRODUCTS.map((product) => (
              <div key={product.slug} className="rule-cell">
                <span className="cell-num">{product.index}</span>
                <h3 className="cell-title">{product.name}</h3>
                <p className="body-copy" style={{ fontSize: "15px" }}>
                  {product.summary}
                </p>
                <Link href={product.href} className="text-link">
                  <span>{product.ctaLabel}</span>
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
