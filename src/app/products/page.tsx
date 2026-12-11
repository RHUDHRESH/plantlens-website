import type { Metadata } from "next";
import Link from "next/link";
import { CUSTOMER_PLAN, PRODUCTS } from "@/data/site";
import { ConceptFigure } from "@/components/ConceptFigure";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore PlantLens embedded electronics, industrial intelligence and Battery Twin X engineering technologies.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="products-hero-heading">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Products</span>
          </nav>
          <div className="split-grid split-center">
            <div className="col-7">
              <p className="eyebrow">Core portfolio</p>
              <h1 id="products-hero-heading" className="display-page">
                Technology built around your application.
              </h1>
              <p className="lead" style={{ marginTop: "22px", maxWidth: "600px" }}>
                Explore embedded electronics, industrial intelligence and
                battery engineering. Every engagement starts with a defined
                problem, clear operating boundaries and a scoped evaluation.
              </p>
              <div className="btn-row" style={{ marginTop: "32px" }}>
                <Link href="/contact" className="btn btn-primary">
                  Discuss your application
                </Link>
              </div>
            </div>
            <div className="col-5">
              <aside className="hero-spec-panel" aria-label="Product line index">
                <div className="hero-spec-panel-head">
                  <span>Portfolio Index</span>
                  <span>03 Core Lines</span>
                </div>
                {PRODUCTS.map((product) => (
                  <div key={product.slug} className="hero-spec-row">
                    <span className="hero-spec-key">
                      {product.index} / {product.status}
                    </span>
                    <Link
                      href={product.href}
                      className="hero-spec-val"
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontWeight: 500,
                      }}
                    >
                      <span>{product.name}</span>
                      <span aria-hidden="true" style={{ color: "var(--pl-steel)" }}>
                        &rarr;
                      </span>
                    </Link>
                  </div>
                ))}
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section className="section band-white" aria-labelledby="catalog-heading">
        <div className="container">
          <h2 id="catalog-heading" className="sr-only">
            Primary Product Lines
          </h2>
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
                    <div className="btn-row" style={{ paddingTop: "8px" }}>
                      <Link href={product.href} className="btn btn-primary btn-sm">
                        {product.ctaLabel}
                      </Link>
                      <Link
                        href={`/contact?interest=${product.interestKey}`}
                        className="btn btn-secondary btn-sm"
                      >
                        Discuss scope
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

      <section className="section band-porcelain rule-top" aria-labelledby="eval-plan-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head-title">
              <p className="eyebrow">Qualification workflow</p>
              <h2 id="eval-plan-heading" className="section-heading">
                How evaluations progress.
              </h2>
            </div>
            <div className="section-head-copy">
              <p className="body-copy">
                We align on technical scope and acceptance evidence before
                hardware commitment or production lots.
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
        </div>
      </section>
    </>
  );
}
