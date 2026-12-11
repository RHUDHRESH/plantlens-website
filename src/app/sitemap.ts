import type { MetadataRoute } from "next";

const LAUNCH_ROUTES = [
  "/",
  "/products",
  "/products/embedded",
  "/products/industrial-intelligence",
  "/products/battery-twin",
  "/company",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
  if (!baseUrl) {
    return [];
  }

  return LAUNCH_ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
