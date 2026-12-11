import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Discuss Your Application",
  description:
    "Share your engineering application, operating conditions and objectives with PlantLens.",
};

interface ContactPageProps {
  searchParams: Promise<{ interest?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;

  return (
    <>
      <section className="page-hero" aria-labelledby="contact-hero-heading">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact</span>
          </nav>
          <div className="split-grid split-center">
            <div className="col-7">
              <p className="eyebrow">Start an engineering discussion</p>
              <h1 id="contact-hero-heading" className="display-page">
                Tell us what you&rsquo;re building.
              </h1>
              <p className="lead" style={{ marginTop: "22px", maxWidth: "600px" }}>
                For a motor demonstration, select Industrial Intelligence
                and tell us which signals you want to see. For other enquiries,
                describe the equipment and the question you want to answer.
              </p>
            </div>
            <div className="col-5">
              <aside className="hero-spec-panel" aria-label="Enquiry intake summary">
                <div className="hero-spec-panel-head">
                  <span>Engineering Intake</span>
                  <span>Direct Review</span>
                </div>
                <div className="hero-spec-row">
                  <span className="hero-spec-key">01 / Scoped Discussion</span>
                  <span className="hero-spec-val">
                    Embedded OEM, industrial diagnostics, Battery Twin X or R&amp;D collaboration.
                  </span>
                </div>
                <div className="hero-spec-row">
                  <span className="hero-spec-key">02 / Evaluation Path</span>
                  <span className="hero-spec-val">
                    Define operating constraints &rarr; agree evaluation criteria &rarr; qualify integration.
                  </span>
                </div>
                <div className="hero-spec-row">
                  <span className="hero-spec-key">03 / Confidentiality</span>
                  <span className="hero-spec-val">
                    Keep the first message non-confidential. Discuss confidentiality terms before sharing technical files.
                  </span>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section className="section band-porcelain">
        <div className="container">
          <div className="split-grid">
            <div className="col-4">
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div>
                  <p className="eyebrow">What helps us scope faster</p>
                  <h2 className="subhead" style={{ marginBottom: "14px" }}>
                    Focus on application constraints.
                  </h2>
                  <p className="body-copy" style={{ fontSize: "15.5px" }}>
                    The most productive first conversations describe the
                    equipment class, operating conditions, interfaces or
                    validation goals rather than broad feature wishlists.
                  </p>
                </div>

                <ul className="spec-list">
                  <li>
                    <span className="spec-marker">01</span>
                    <span style={{ fontSize: "15px" }}>
                      <strong>Embedded OEM:</strong> target equipment, control
                      I/O, voltage class and qualification milestones.
                    </span>
                  </li>
                  <li>
                    <span className="spec-marker">02</span>
                    <span style={{ fontSize: "15px" }}>
                      <strong>Industrial Intelligence:</strong> machine type,
                      signals available and fault or baseline questions.
                    </span>
                  </li>
                  <li>
                    <span className="spec-marker">03</span>
                    <span style={{ fontSize: "15px" }}>
                      <strong>Battery Twin X:</strong> cell/pack dataset format,
                      modelling interest or laboratory bench requirements.
                    </span>
                  </li>
                </ul>

                <div className="callout">
                  <p className="callout-title">Information handling</p>
                  <p className="body-copy" style={{ fontSize: "14.5px" }}>
                    Do not share confidential schematics, proprietary firmware
                    or NDA-restricted data in this initial form. We can align on
                    mutual confidentiality before detailed technical exchange.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-8">
              <ContactForm initialInterest={params.interest} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
