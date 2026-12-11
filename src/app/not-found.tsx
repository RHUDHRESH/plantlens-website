import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section band-white">
      <div className="container">
        <div className="reading">
          <p className="eyebrow">404 / Page not found</p>
          <h1 className="display-page">This page does not exist.</h1>
          <p className="lead" style={{ marginTop: "20px" }}>
            The route you requested is either unavailable or not part of the
            published PlantLens launch site.
          </p>
          <div className="btn-row" style={{ marginTop: "32px" }}>
            <Link href="/" className="btn btn-primary">
              Return to home
            </Link>
            <Link href="/products" className="btn btn-secondary">
              Explore products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
