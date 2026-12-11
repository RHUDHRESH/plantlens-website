"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BRAND_LOGO } from "@/data/assets";
import { PRODUCTS, TECHNOLOGY_PROGRAMS } from "@/data/site";

type OpenMenu = "products" | "technology" | null;

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function updateProgress() {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    }
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [pathname]);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="site-header" ref={navRef}>
      <div className="container header-inner">
        <Link href="/" className="brand-link" aria-label="PlantLens — Home">
          <img
            src={BRAND_LOGO.url}
            alt={BRAND_LOGO.alt}
            width={BRAND_LOGO.width}
            height={BRAND_LOGO.height}
            className="brand-logo"
          />
        </Link>

        <nav className="nav-desktop" aria-label="Primary navigation">
          <div className="nav-item">
            <button
              type="button"
              className={`nav-trigger${
                pathname.startsWith("/products") ? " is-active" : ""
              }`}
              aria-expanded={openMenu === "products"}
              aria-controls="menu-products"
              onClick={() =>
                setOpenMenu((prev) => (prev === "products" ? null : "products"))
              }
            >
              <span>Products</span>
              <svg
                className="nav-chevron"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            </button>
            {openMenu === "products" && (
              <div id="menu-products" className="nav-dropdown" role="region" aria-label="Products menu">
                <Link href="/products" className="nav-dropdown-link">
                  <span className="nav-dropdown-title">All Products</span>
                  <span className="nav-dropdown-meta">
                    Overview of core commercial development lines
                  </span>
                </Link>
                <div className="nav-divider" />
                {PRODUCTS.map((product) => (
                  <Link
                    key={product.slug}
                    href={product.href}
                    className="nav-dropdown-link"
                  >
                    <span className="nav-dropdown-title">
                      <span>{product.name}</span>
                      <span className="nav-dropdown-pill">{product.index}</span>
                    </span>
                    <span className="nav-dropdown-meta">{product.tagline}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="nav-item">
            <button
              type="button"
              className={`nav-trigger${
                pathname.startsWith("/technology") ? " is-active" : ""
              }`}
              aria-expanded={openMenu === "technology"}
              aria-controls="menu-technology"
              onClick={() =>
                setOpenMenu((prev) =>
                  prev === "technology" ? null : "technology"
                )
              }
            >
              <span>Technology</span>
              <svg
                className="nav-chevron"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            </button>
            {openMenu === "technology" && (
              <div id="menu-technology" className="nav-dropdown" role="region" aria-label="Technology programmes menu">
                {TECHNOLOGY_PROGRAMS.map((tech) => (
                  <Link
                    key={tech.slug}
                    href={tech.href}
                    className="nav-dropdown-link"
                  >
                    <span className="nav-dropdown-title">
                      <span>{tech.name}</span>
                      <span className="nav-dropdown-pill">{tech.status}</span>
                    </span>
                    <span className="nav-dropdown-meta">{tech.summary}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/company"
            className="nav-link"
            aria-current={pathname === "/company" ? "page" : undefined}
          >
            Company
          </Link>

          <Link
            href="/contact"
            className="nav-link"
            aria-current={pathname === "/contact" ? "page" : undefined}
          >
            Contact
          </Link>
        </nav>

        <div className="header-actions">
          <Link href="/contact" className="btn btn-primary btn-sm header-cta">
            Discuss your application
          </Link>
          <button
            type="button"
            className="mobile-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M4 4l12 12M16 4L4 16"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="square"
                />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M3 5h14M3 10h14M3 15h14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="square"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer${mobileOpen ? " is-open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-group">
          <p className="mobile-group-label">Products</p>
          <div className="mobile-links">
            <Link href="/products" className="mobile-link">
              All Products
            </Link>
            {PRODUCTS.map((product) => (
              <Link key={product.slug} href={product.href} className="mobile-link">
                <span>{product.name}</span>
                <span className="nav-dropdown-pill">{product.index}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mobile-group">
          <p className="mobile-group-label">Technology Development</p>
          <div className="mobile-links">
            {TECHNOLOGY_PROGRAMS.map((tech) => (
              <Link key={tech.slug} href={tech.href} className="mobile-link">
                <span>{tech.name}</span>
                <span className="nav-dropdown-pill">{tech.status}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mobile-group">
          <p className="mobile-group-label">Company</p>
          <div className="mobile-links">
            <Link href="/company" className="mobile-link">
              About PlantLens
            </Link>
            <Link href="/contact" className="mobile-link">
              Contact
            </Link>
          </div>
        </div>

        <div style={{ paddingTop: "24px" }}>
          <Link
            href="/contact"
            className="btn btn-primary"
            style={{ width: "100%" }}
          >
            Discuss your application
          </Link>
        </div>
      </div>

      <div className="header-progress-track" aria-hidden="true">
        <div
          className="header-progress-fill"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
