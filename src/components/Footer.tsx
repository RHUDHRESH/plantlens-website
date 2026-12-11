import Link from "next/link";
import { BRAND_LOGO } from "@/data/assets";
import { PRODUCTS, SITE_META, TECHNOLOGY_PROGRAMS } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="footer-brand-box" aria-label="PlantLens — Home">
              <img
                src={BRAND_LOGO.url}
                alt={BRAND_LOGO.alt}
                width={BRAND_LOGO.width}
                height={BRAND_LOGO.height}
                className="brand-logo"
              />
            </Link>
            <p
              style={{
                margin: "0 0 10px",
                fontSize: "15px",
                color: "#FFFFFF",
                fontWeight: 500,
              }}
            >
              {SITE_META.signature}
            </p>
            <p
              style={{
                margin: 0,
                fontSize: "14px",
                color: "#B4C8DA",
                maxWidth: "340px",
                lineHeight: 1.6,
              }}
            >
              {SITE_META.companyLegal} develops embedded electronics, industrial
              intelligence and battery engineering technologies for equipment
              makers and research teams.
            </p>
          </div>

          <div>
            <p className="footer-col-title">Products</p>
            <ul className="footer-links">
              <li>
                <Link href="/products">Products Overview</Link>
              </li>
              {PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link href={product.href}>{product.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer-col-title">Technology</p>
            <ul className="footer-links">
              {TECHNOLOGY_PROGRAMS.map((tech) => (
                <li key={tech.slug}>
                  <Link href={tech.href}>{tech.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer-col-title">Company</p>
            <ul className="footer-links">
              <li>
                <Link href="/company">About PlantLens</Link>
              </li>
              <li>
                <Link href="/contact">Discuss your application</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p style={{ margin: 0 }}>
            &copy; {new Date().getFullYear()} {SITE_META.companyLegal}. All
            rights reserved.
          </p>
          <p style={{ margin: 0, maxWidth: "620px" }}>
            Visual assets labelled &ldquo;Concept illustration&rdquo; are
            synthetic conceptual renderings and do not represent manufactured
            PlantLens hardware, owned facilities or measured test outputs.
          </p>
        </div>
      </div>
    </footer>
  );
}
