export interface AssetVariant {
  url: string;
  width: number;
  height: number;
}

export interface SiteAsset {
  id: AssetId;
  title: string;
  width: number;
  height: number;
  alt: string;
  objectPosition: string;
  conceptNote: string;
  variants: AssetVariant[];
}

export type AssetId =
  | "01-home-hero"
  | "02-embedded-exploded"
  | "03-industrial-diagnostics"
  | "04-battery-twin-hero"
  | "05-industrial-pump-detail"
  | "06-embedded-studio"
  | "07-embedded-hero"
  | "08-battery-physical-to-digital"
  | "09-embedded-hero-alternate"
  | "10-industry-future"
  | "11-motor-closeup"
  | "12-battery-electrothermal-concept";

export const BRAND_LOGO = {
  url: "/brand/plantlens-logo.webp",
  width: 1255,
  height: 370,
  alt: "PlantLens Technologies Private Limited",
} as const;

export const SITE_ASSETS: Record<AssetId, SiteAsset> = {
  "01-home-hero": {
    id: "01-home-hero",
    title: "Homepage hero",
    width: 1672,
    height: 941,
    alt: "Dark industrial research environment with clear left-side space for headline.",
    objectPosition: "right center",
    conceptNote: "Concept illustration — illustrative engineering environment, not a PlantLens-owned facility.",
    variants: [
      { url: "/images/01-home-hero-640.webp", width: 640, height: 360 },
      { url: "/images/01-home-hero-960.webp", width: 960, height: 540 },
      { url: "/images/01-home-hero-1440.webp", width: 1440, height: 810 },
      { url: "/images/01-home-hero-1672.webp", width: 1672, height: 941 },
    ],
  },
  "02-embedded-exploded": {
    id: "02-embedded-exploded",
    title: "Embedded OEM product detail",
    width: 1672,
    height: 941,
    alt: "Concept exploded view of a rugged embedded controller.",
    objectPosition: "center",
    conceptNote: "Concept illustration — representative controller assembly, not a released production unit.",
    variants: [
      { url: "/images/02-embedded-exploded-640.webp", width: 640, height: 360 },
      { url: "/images/02-embedded-exploded-960.webp", width: 960, height: 540 },
      { url: "/images/02-embedded-exploded-1440.webp", width: 1440, height: 810 },
      { url: "/images/02-embedded-exploded-1672.webp", width: 1672, height: 941 },
    ],
  },
  "03-industrial-diagnostics": {
    id: "03-industrial-diagnostics",
    title: "Industrial intelligence hero",
    width: 1672,
    height: 941,
    alt: "Concept pump and motor monitoring scene with illustrative traces.",
    objectPosition: "center",
    conceptNote: "Concept illustration — illustrative sensing concept, not live measured diagnostics.",
    variants: [
      { url: "/images/03-industrial-diagnostics-640.webp", width: 640, height: 360 },
      { url: "/images/03-industrial-diagnostics-960.webp", width: 960, height: 540 },
      { url: "/images/03-industrial-diagnostics-1440.webp", width: 1440, height: 810 },
      { url: "/images/03-industrial-diagnostics-1672.webp", width: 1672, height: 941 },
    ],
  },
  "04-battery-twin-hero": {
    id: "04-battery-twin-hero",
    title: "Battery Twin X hero",
    width: 1672,
    height: 941,
    alt: "Concept battery pack transitioning into a digital model.",
    objectPosition: "center",
    conceptNote: "Concept illustration — physical-to-digital battery modelling concept, not a certified pack or measured telemetry.",
    variants: [
      { url: "/images/04-battery-twin-hero-640.webp", width: 640, height: 360 },
      { url: "/images/04-battery-twin-hero-960.webp", width: 960, height: 540 },
      { url: "/images/04-battery-twin-hero-1440.webp", width: 1440, height: 810 },
      { url: "/images/04-battery-twin-hero-1672.webp", width: 1672, height: 941 },
    ],
  },
  "05-industrial-pump-detail": {
    id: "05-industrial-pump-detail",
    title: "Industrial pump detail",
    width: 1914,
    height: 822,
    alt: "Concept motor and pump assembly with sensing hardware.",
    objectPosition: "center",
    conceptNote: "Concept illustration — representative pump and sensing installation.",
    variants: [
      { url: "/images/05-industrial-pump-detail-640.webp", width: 640, height: 275 },
      { url: "/images/05-industrial-pump-detail-960.webp", width: 960, height: 412 },
      { url: "/images/05-industrial-pump-detail-1440.webp", width: 1440, height: 618 },
      { url: "/images/05-industrial-pump-detail-1914.webp", width: 1914, height: 822 },
    ],
  },
  "06-embedded-studio": {
    id: "06-embedded-studio",
    title: "Embedded studio view",
    width: 1448,
    height: 1086,
    alt: "Concept ECU on a light studio background.",
    objectPosition: "center",
    conceptNote: "Concept illustration — illustrative controller enclosure, not a production photograph.",
    variants: [
      { url: "/images/06-embedded-studio-640.webp", width: 640, height: 480 },
      { url: "/images/06-embedded-studio-960.webp", width: 960, height: 720 },
      { url: "/images/06-embedded-studio-1440.webp", width: 1440, height: 1080 },
      { url: "/images/06-embedded-studio-1448.webp", width: 1448, height: 1086 },
    ],
  },
  "07-embedded-hero": {
    id: "07-embedded-hero",
    title: "Embedded OEM hero",
    width: 1914,
    height: 822,
    alt: "Concept controller on right with negative space for text.",
    objectPosition: "right center",
    conceptNote: "Concept illustration — embedded controller concept, not manufactured PlantLens hardware.",
    variants: [
      { url: "/images/07-embedded-hero-640.webp", width: 640, height: 275 },
      { url: "/images/07-embedded-hero-960.webp", width: 960, height: 412 },
      { url: "/images/07-embedded-hero-1440.webp", width: 1440, height: 618 },
      { url: "/images/07-embedded-hero-1914.webp", width: 1914, height: 822 },
    ],
  },
  "08-battery-physical-to-digital": {
    id: "08-battery-physical-to-digital",
    title: "Battery physical to digital",
    width: 1672,
    height: 941,
    alt: "Concept physical cylindrical cell module and illustrative digital twin.",
    objectPosition: "center",
    conceptNote: "Concept illustration — workflow concept showing physical cell module and digital representation.",
    variants: [
      { url: "/images/08-battery-physical-to-digital-640.webp", width: 640, height: 360 },
      { url: "/images/08-battery-physical-to-digital-960.webp", width: 960, height: 540 },
      { url: "/images/08-battery-physical-to-digital-1440.webp", width: 1440, height: 810 },
      { url: "/images/08-battery-physical-to-digital-1672.webp", width: 1672, height: 941 },
    ],
  },
  "09-embedded-hero-alternate": {
    id: "09-embedded-hero-alternate",
    title: "Embedded close-up",
    width: 1914,
    height: 822,
    alt: "Concept close-up of electronics on right, dark left-side negative space.",
    objectPosition: "right center",
    conceptNote: "Concept illustration — illustrative electronics hardware detail.",
    variants: [
      { url: "/images/09-embedded-hero-alternate-640.webp", width: 640, height: 275 },
      { url: "/images/09-embedded-hero-alternate-960.webp", width: 960, height: 412 },
      { url: "/images/09-embedded-hero-alternate-1440.webp", width: 1440, height: 618 },
      { url: "/images/09-embedded-hero-alternate-1914.webp", width: 1914, height: 822 },
    ],
  },
  "10-industry-future": {
    id: "10-industry-future",
    title: "Industry application environment",
    width: 1915,
    height: 821,
    alt: "Concept manufacturing hall at dusk; not a PlantLens-owned facility.",
    objectPosition: "center",
    conceptNote: "Concept illustration — illustrative industrial facility, not a PlantLens-owned plant.",
    variants: [
      { url: "/images/10-industry-future-640.webp", width: 640, height: 274 },
      { url: "/images/10-industry-future-960.webp", width: 960, height: 412 },
      { url: "/images/10-industry-future-1440.webp", width: 1440, height: 617 },
      { url: "/images/10-industry-future-1915.webp", width: 1915, height: 821 },
    ],
  },
  "11-motor-closeup": {
    id: "11-motor-closeup",
    title: "Industrial motor close-up",
    width: 1672,
    height: 941,
    alt: "Concept close-up of industrial motor assembly.",
    objectPosition: "center",
    conceptNote: "Concept illustration — illustrative electric motor assembly.",
    variants: [
      { url: "/images/11-motor-closeup-640.webp", width: 640, height: 360 },
      { url: "/images/11-motor-closeup-960.webp", width: 960, height: 540 },
      { url: "/images/11-motor-closeup-1440.webp", width: 1440, height: 810 },
      { url: "/images/11-motor-closeup-1672.webp", width: 1672, height: 941 },
    ],
  },
  "12-battery-electrothermal-concept": {
    id: "12-battery-electrothermal-concept",
    title: "Battery electrothermal concept",
    width: 1672,
    height: 941,
    alt: "Concept battery module and illustrative thermal visualization, not measured results.",
    objectPosition: "center",
    conceptNote: "Concept illustration — conceptual electrothermal view only, not measured thermal results.",
    variants: [
      { url: "/images/12-battery-electrothermal-concept-640.webp", width: 640, height: 360 },
      { url: "/images/12-battery-electrothermal-concept-960.webp", width: 960, height: 540 },
      { url: "/images/12-battery-electrothermal-concept-1440.webp", width: 1440, height: 810 },
      { url: "/images/12-battery-electrothermal-concept-1672.webp", width: 1672, height: 941 },
    ],
  },
};

export function buildSrcSet(asset: SiteAsset): string {
  return asset.variants.map((v) => `${v.url} ${v.width}w`).join(", ");
}

export function getDefaultSrc(asset: SiteAsset): string {
  return asset.variants[2]?.url ?? asset.variants[asset.variants.length - 1].url;
}
