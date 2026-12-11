import type { AssetId } from "./assets";

export const SITE_META = {
  companyLegal: "PlantLens Technologies Private Limited",
  brandName: "PlantLens",
  signature: "See what others miss.",
  defaultTitle: "PlantLens — Embedded Electronics, Industrial Intelligence & Battery Engineering",
  defaultDescription:
    "PlantLens Technologies Private Limited develops embedded electronics, industrial intelligence and battery engineering technologies for equipment makers and engineering teams.",
} as const;

export interface ProductSummary {
  slug: string;
  href: string;
  index: string;
  name: string;
  tagline: string;
  summary: string;
  ctaLabel: string;
  status: string;
  assetId: AssetId;
  interestKey: string;
}

export const PRODUCTS: ProductSummary[] = [
  {
    slug: "embedded",
    href: "/products/embedded",
    index: "01",
    name: "Embedded OEM",
    tagline: "Intelligence inside your products.",
    summary:
      "Application-specific controllers, sensing electronics, embedded firmware and end-of-line validation workflows designed for equipment integration.",
    ctaLabel: "Explore embedded systems",
    status: "In development · First design-in scoped",
    assetId: "07-embedded-hero",
    interestKey: "embedded-oem",
  },
  {
    slug: "industrial-intelligence",
    href: "/products/industrial-intelligence",
    index: "02",
    name: "Industrial Intelligence",
    tagline: "See what your machines are telling you.",
    summary:
      "Read-only operational evidence, timestamped event history and structured diagnostics to investigate equipment behaviour and support maintenance decisions.",
    ctaLabel: "Explore industrial intelligence",
    status: "In development · Scoped evaluation",
    assetId: "03-industrial-diagnostics",
    interestKey: "industrial-intelligence",
  },
  {
    slug: "battery-twin",
    href: "/products/battery-twin",
    index: "03",
    name: "Battery Twin X",
    tagline: "Understand your battery. Engineer with evidence.",
    summary:
      "Recorded-data electrothermal modelling workbench paired with a planned supervised physical validation bench and bounded engineering workflows.",
    ctaLabel: "Explore Battery Twin X",
    status: "Workbench foundation · Bench in development",
    assetId: "04-battery-twin-hero",
    interestKey: "battery-twin-software",
  },
];

export interface TechnologyProgram {
  slug: string;
  href: string;
  index: string;
  name: string;
  status: "In development" | "Research programme";
  headline: string;
  subheading: string;
  summary: string;
  scopePoints: string[];
  boundaries: string[];
  ctaLabel: string;
  interestKey: string;
}

export const TECHNOLOGY_PROGRAMS: TechnologyProgram[] = [
  {
    slug: "cladbit",
    href: "/technology/cladbit",
    index: "T1",
    name: "Cladbit",
    status: "In development",
    headline: "Embedded computing, built around the application.",
    subheading:
      "A proposed family of MCU and MPU modules, reference designs and firmware support for equipment makers. Begin with commercial silicon and funded design-ins. Custom silicon remains research.",
    summary:
      "Reusable MCU and MPU compute modules built on commercial silicon with board support packages, sample firmware and manufacturing test hooks.",
    scopePoints: [
      "MCU modules built on commercial silicon with BSP, sample firmware, debug headers and production test support.",
      "MPU system-on-module architecture with Linux BSP and carrier reference designs as funded programs mature.",
      "Structured change control, BOM traceability and qualification handoff for OEM equipment teams.",
    ],
    boundaries: [
      "Cladbit is a proposed PlantLens product line, not a separate semiconductor manufacturer.",
      "No proprietary manufactured silicon is claimed; FPGA/licensed IP and test silicon remain gated future research.",
    ],
    ctaLabel: "Register development interest",
    interestKey: "cladbit",
  },
  {
    slug: "power-magnetics",
    href: "/technology/power-magnetics",
    index: "T2",
    name: "Power & Magnetics",
    status: "In development",
    headline: "Engineer dependable power systems.",
    subheading:
      "Develop monitoring and auxiliary electronics for transformers and explore application-specific magnetic components through qualified partners. Complete transformer manufacture is conditional, not an available catalogue.",
    summary:
      "Transformer monitoring, auxiliary electronics and partner-built magnetic components scoped to specific equipment applications.",
    scopePoints: [
      "Transformer monitoring and auxiliary control electronics, including cooling control subject to qualification.",
      "Application-specific low-power magnetic components developed with qualified manufacturing partners.",
      "Integration with read-only instrumentation and traceable acceptance testing.",
    ],
    boundaries: [
      "PlantLens does not operate a transformer factory or offer an off-the-shelf distribution transformer catalogue.",
      "Complete transformer manufacture is conditional on buyer commitments, compliant suppliers, qualification and warranty capacity.",
    ],
    ctaLabel: "Discuss a power application",
    interestKey: "power-magnetics",
  },
  {
    slug: "wireless-power",
    href: "/technology/wireless-power",
    index: "T3",
    name: "Wireless Power",
    status: "Research programme",
    headline: "Power transfer starts with understanding the field.",
    subheading:
      "Sensing-led wireless charging research for four-wheel EVs, beginning with receiver-position estimation and conductive-object detection before power enablement.",
    summary:
      "Sensing-first wireless charging research: planar alignment sensing, conductive-object detection and confidence-aware power enablement.",
    scopePoints: [
      "Sensing and control module first: planar sensing array, receiver-position estimation, conductive-object detection and confidence-aware power recommendation.",
      "Stationary multi-coil ground pad, matched receiver integration kit and qualification bench/digital twin following partner validation.",
      "Longer-term segmented-road dynamic transfer programme explored only as a conditional multi-stage roadmap.",
    ],
    boundaries: [
      "Research targets such as lateral alignment tolerance and moving-rig speed trials are programme objectives, not achieved or certified claims.",
      "No autonomous or unqualified live-power enablement; local safety authority governs every stage.",
    ],
    ctaLabel: "Discuss a research partnership",
    interestKey: "wireless-power",
  },
  {
    slug: "cloud",
    href: "/technology/cloud",
    index: "T4",
    name: "Cloud & Connected Systems",
    status: "In development",
    headline: "Connect engineering evidence, not just devices.",
    subheading:
      "Local acquisition, reproducible analysis and a planned optional connected layer for approved data, fleet workflows and supervised remote testing. Foundry Grid is a research and service roadmap, not a live marketplace.",
    summary:
      "Local-first acquisition and replay with an optional tenant-isolated connected layer and staged supervised remote laboratory access.",
    scopePoints: [
      "Local acquisition, buffering, replay and structured export that operate independently of cloud connectivity.",
      "Optional tenant-isolated cloud storage, signed releases, rollback controls, access governance and audit exports as demand develops.",
      "Foundry Grid staged remote-lab roadmap: technician-assisted paid tests first, reserved MCU fixtures next, supervised instrument access only with local operator authority.",
    ],
    boundaries: [
      "Local equipment operation and safety never depend on cloud availability.",
      "Foundry Grid is a staged development roadmap, not an active self-service marketplace.",
    ],
    ctaLabel: "Discuss connected systems",
    interestKey: "other",
  },
  {
    slug: "research",
    href: "/technology/research",
    index: "T5",
    name: "Research & Development",
    status: "Research programme",
    headline: "Explore what comes next.",
    subheading:
      "Staged research in physical intelligence, embedded computing, power systems and supervised remote laboratories. We publish only substantiated engineering results.",
    summary:
      "Disciplined staged research connecting physical hardware, measurement provenance and bounded modelling.",
    scopePoints: [
      "Physical intelligence workflows combining calibrated models, recorded datasets and explicit uncertainty bounds.",
      "Reusable embedded architectures, qualification fixtures and test traceability across OEM hardware lines.",
      "Collaborative experimental programmes with industry engineering teams and academic laboratories.",
    ],
    boundaries: [
      "Exploratory internal research tracks remain internal until backed by defensible experimental evidence and a formal publication review.",
      "No unverified roadmap ambitions are presented as shipping commercial products.",
    ],
    ctaLabel: "Discuss research collaboration",
    interestKey: "other",
  },
];

export interface IndustryDomain {
  slug: string;
  href: string;
  index: string;
  name: string;
  headline: string;
  summary: string;
  applications: string[];
  note: string;
  ctaLabel: string;
  interestKey: string;
}

export const INDUSTRIES: IndustryDomain[] = [
  {
    slug: "industrial",
    href: "/industries/industrial",
    index: "01",
    name: "Industrial Equipment",
    headline: "Build and understand better industrial equipment.",
    summary: "Controller design-ins, read-only motor and pump evidence, and structured commissioning evaluations.",
    applications: [
      "Low-voltage control PCBs and starter-panel controller design-ins for pump and machine OEMs.",
      "Non-invasive voltage, current, speed, vibration and temperature evidence for motor and pump diagnostics.",
      "End-of-line validation fixtures and traceable commissioning records.",
    ],
    note: "Existing qualified industrial controls and safety relays always retain authority over machinery operation.",
    ctaLabel: "Discuss an industrial application",
    interestKey: "industrial-intelligence",
  },
  {
    slug: "mobility",
    href: "/industries/mobility",
    index: "02",
    name: "Mobility & Robotics",
    headline: "Engineering intelligence for mobility.",
    summary: "Embedded control subsystems, battery diagnostics, BMS-oriented study and partner-led wireless power research.",
    applications: [
      "Application-specific embedded controllers and sensing electronics for mobile platforms and robotics.",
      "Battery behaviour investigation, load-profile evaluation and BMS algorithm study using Battery Twin X.",
      "Sensing-first wireless charging alignment and foreign-object detection research.",
    ],
    note: "PlantLens makes no qualified automotive production claims; engagements begin as scoped engineering evaluations.",
    ctaLabel: "Discuss mobility engineering",
    interestKey: "embedded-oem",
  },
  {
    slug: "energy",
    href: "/industries/energy",
    index: "03",
    name: "Energy & Electrification",
    headline: "Engineer more informed energy systems.",
    summary: "Battery modelling and supervised validation, transformer monitoring electronics and power-system development.",
    applications: [
      "Electrothermal battery modelling and measured-versus-predicted validation across storage operating profiles.",
      "Transformer monitoring and auxiliary electronics developed to defined qualification boundaries.",
      "Partner-sourced custom magnetic subassemblies where application requirements justify dedicated design.",
    ],
    note: "Hardware specifications and ratings are confirmed only after application review and formal qualification.",
    ctaLabel: "Discuss an energy application",
    interestKey: "power-magnetics",
  },
  {
    slug: "education",
    href: "/industries/education",
    index: "04",
    name: "Research & Education",
    headline: "Bring real engineering evidence into the laboratory.",
    summary: "Battery Twin X Bench configurations and trainer retrofits with supervised experiments, recorded data and faculty handover.",
    applications: [
      "Supervised battery laboratory stations combining programmable load profiles with repeatable data export.",
      "Structured experiment handbooks spanning live supervised, recorded/replay, model-only and de-energised exercises.",
      "Integration assessments for existing laboratory instruments and faculty training handover.",
    ],
    note: "Activity lists, starter hardware and safety procedures are confirmed explicitly for every institutional quote.",
    ctaLabel: "Discuss your laboratory",
    interestKey: "battery-twin-bench",
  },
];

export interface ValidationMetric {
  endpoint: string;
  cases: number;
  modelMae: string;
  referenceMae: string;
  coverage: string;
  coveragePct: number;
  modelNumeric: number;
  referenceNumeric: number;
  unit: string;
  modelBetter: boolean;
}

export const BATTERY_VALIDATION_RESULTS: ValidationMetric[] = [
  {
    endpoint: "Time to voltage cutoff",
    cases: 643,
    modelMae: "3.62 min",
    referenceMae: "20.18 min",
    coverage: "72.8%",
    coveragePct: 72.8,
    modelNumeric: 3.62,
    referenceNumeric: 20.18,
    unit: "min",
    modelBetter: true,
  },
  {
    endpoint: "Remaining energy",
    cases: 660,
    modelMae: "0.281 Wh",
    referenceMae: "0.744 Wh",
    coverage: "82.9%",
    coveragePct: 82.9,
    modelNumeric: 0.281,
    referenceNumeric: 0.744,
    unit: "Wh",
    modelBetter: true,
  },
  {
    endpoint: "Surface temperature rise",
    cases: 660,
    modelMae: "4.01 °C",
    referenceMae: "6.26 °C",
    coverage: "38.3%",
    coveragePct: 38.3,
    modelNumeric: 4.01,
    referenceNumeric: 6.26,
    unit: "°C",
    modelBetter: true,
  },
  {
    endpoint: "Next capacity check",
    cases: 670,
    modelMae: "0.0286 Ah",
    referenceMae: "0.0275 Ah",
    coverage: "71.6%",
    coveragePct: 71.6,
    modelNumeric: 0.0286,
    referenceNumeric: 0.0275,
    unit: "Ah",
    modelBetter: false,
  },
];

export const INTEREST_OPTIONS = [
  { value: "embedded-oem", label: "Embedded OEM" },
  { value: "industrial-intelligence", label: "Industrial Intelligence" },
  { value: "battery-twin-software", label: "Battery Twin X — Software Workbench" },
  { value: "battery-twin-bench", label: "Battery Twin X — Supervised Physical Bench" },
  { value: "power-magnetics", label: "Power & Magnetics" },
  { value: "cladbit", label: "Cladbit Embedded Computing" },
  { value: "wireless-power", label: "Wireless Power Research" },
  { value: "other", label: "Other Engineering Enquiry" },
] as const;

export const CUSTOMER_PLAN = [
  {
    step: "01",
    title: "Define",
    description:
      "Share the application, operating conditions, interfaces and technical constraints with our engineering team.",
  },
  {
    step: "02",
    title: "Evaluate",
    description:
      "Agree on a scoped technical evaluation, required measurement evidence and clear acceptance criteria before committing.",
  },
  {
    step: "03",
    title: "Integrate",
    description:
      "Validate against the agreed requirements, review test traceability and qualify the next step toward production or lab handover.",
  },
] as const;
