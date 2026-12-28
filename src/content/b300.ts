/**
 * Single source of truth for every fact on the B300 landing page.
 *
 * Rules:
 * - NVIDIA figures are copied verbatim from the pages listed in `sources`.
 *   Do not round, restate or add figures that are not on those pages.
 * - NeoCloudz facility claims come from the NeoCloudz landing page and the
 *   supplied B300 banner.
 * - Every fact carries the id of its source so the page can cite it.
 */

export type SourceId = "hgx" | "dgx" | "neocloudz";

export const sources: Record<
  SourceId,
  { n: number; title: string; publisher: string; url: string; note: string }
> = {
  hgx: {
    n: 1,
    title: "NVIDIA HGX Platform: HGX B300 specifications",
    publisher: "NVIDIA",
    url: "https://www.nvidia.com/en-us/data-center/hgx/",
    note: "Compute, memory, NVLink and networking figures for the 8-GPU HGX B300 and HGX B200 platforms.",
  },
  dgx: {
    n: 2,
    title: "NVIDIA DGX B300",
    publisher: "NVIDIA",
    url: "https://www.nvidia.com/en-us/data-center/dgx-b300/",
    note: "Generational comparison against DGX B200.",
  },
  neocloudz: {
    n: 3,
    title: "NeoCloudz: AI infrastructure",
    publisher: "NeoCloudz",
    url: "https://www.neocloudz.com/landing-page",
    note: "Facility, compliance, uptime and tenancy details.",
  },
};

export const CONTACT_URL =
  "https://www.neocloudz.com/contact?source=b300-landing&cta=reserve_capacity";
export const SITE_URL = "https://www.neocloudz.com";
export const SIGN_IN_URL = "https://console.neocloudz.com/authentication/signin";
export const SIGN_UP_URL = "https://console.neocloudz.com/authentication/signup";

/* ------------------------------------------------------------------ */
/* Site navigation and footer, mirroring https://www.neocloudz.com/    */
/* ------------------------------------------------------------------ */

const SITE = "https://www.neocloudz.com";

export type NavLink = { label: string; href: string; badge?: string };
/** In-page navigation for this landing page. */
export const sectionNav = [
  { href: "#overview", label: "Overview" },
  { href: "#specs", label: "Specifications" },
  { href: "#performance", label: "Performance" },
  { href: "#workloads", label: "Workloads" },
  { href: "#infrastructure", label: "Infrastructure" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Products",
    links: [
      { label: "Token Factory", href: `${SITE}/token-factory`, badge: "Beta" },
      { label: "AI Factory as a Service", href: `${SITE}/ai-factory-as-a-service` },
      { label: "GPU as a Service", href: `${SITE}/gpu-as-a-service` },
      { label: "ML as a Service", href: `${SITE}/ml-as-a-service` },
      { label: "Managed Kubernetes", href: `${SITE}/products#k8s` },
      { label: "AI Storage", href: `${SITE}/products#storage` },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "All Solutions", href: `${SITE}/solution` },
      { label: "AI Model Training", href: `${SITE}/solution#training` },
      { label: "AI Inference & Deployment", href: `${SITE}/solution#inference` },
      { label: "Rendering & Simulation", href: `${SITE}/solution#rendering` },
      { label: "Research & Experimentation", href: `${SITE}/solution#research` },
      { label: "Enterprise Solutions", href: `${SITE}/enterprise` },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About NeoCloudz", href: `${SITE}/about` },
      { label: "Contact Us", href: `${SITE}/contact?source=footer&cta=contact` },
      { label: "Careers", href: `${SITE}/career` },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: `${SITE}/contact?source=footer&cta=documentation` },
      { label: "API Reference", href: `${SITE}/contact?source=footer&cta=api_reference` },
      { label: "Support", href: `${SITE}/contact?source=footer&cta=support` },
    ],
  },
];

export const footerLegal: NavLink[] = [
  { label: "Privacy Policy", href: `${SITE}/privacy-policy` },
  { label: "Terms of Service", href: `${SITE}/terms-of-service` },
  { label: "Cookie Policy", href: `${SITE}/cookie-policy` },
  { label: "Security", href: `${SITE}/security` },
];

export const socials = [
  { label: "X", href: "https://x.com/Neocloudz" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/neo-cloudz/" },
  { label: "Instagram", href: "https://www.instagram.com/neocloudz/" },
  { label: "Facebook", href: "https://www.facebook.com/people/NeoCloudz/61589451923838/" },
] as const;

/** From the supplied banner. */
export const proofPoints = [
  { icon: "server", title: "Dedicated", subtitle: "Bare Metal" },
  { icon: "pin", title: "US-Based", subtitle: "AI Data Center" },
  { icon: "calendar", title: "Monthly &", subtitle: "Long-Term Rentals" },
] as const;

/* ------------------------------------------------------------------ */
/* Specifications: NVIDIA HGX B300 table, verbatim                    */
/* ------------------------------------------------------------------ */

export type SpecRow = {
  label: string;
  /** As NVIDIA lists it (sparse where a footnote says so). */
  value: string;
  /**
   * Dense value. FP4 dense is listed by NVIDIA (144 | 108 PFLOPS).
   * Other Tensor Core rows are derived from NVIDIA footnote 2:
   * "Specification in Sparse. Dense is ½ sparse spec shown."
   */
  dense?: string;
  footnote?: "sparse-dense" | "sparse" | "vs-blackwell";
};

export const specGroups: { title: string; rows: SpecRow[] }[] = [
  {
    title: "Platform",
    rows: [
      { label: "Form factor", value: "8x NVIDIA Blackwell Ultra SXM" },
      { label: "Total memory", value: "2.1 TB" },
      { label: "Attention performance", value: "2x", footnote: "vs-blackwell" },
    ],
  },
  {
    title: "Tensor Core compute",
    rows: [
      { label: "FP4 Tensor Core", value: "144 PFLOPS", dense: "108 PFLOPS", footnote: "sparse-dense" },
      { label: "FP8/FP6 Tensor Core", value: "72 PFLOPS", dense: "36 PFLOPS", footnote: "sparse" },
      { label: "INT8 Tensor Core", value: "3 POPS", dense: "1.5 POPS", footnote: "sparse" },
      { label: "FP16/BF16 Tensor Core", value: "36 PFLOPS", dense: "18 PFLOPS", footnote: "sparse" },
      { label: "TF32 Tensor Core", value: "18 PFLOPS", dense: "9 PFLOPS", footnote: "sparse" },
      { label: "FP32", value: "600 TFLOPS" },
      { label: "FP64/FP64 Tensor Core", value: "10 TFLOPS" },
    ],
  },
  {
    title: "Interconnect & networking",
    rows: [
      { label: "NVIDIA NVLink", value: "Fifth generation" },
      { label: "NVIDIA NVLink Switch", value: "NVLink 5 Switch" },
      { label: "NVLink GPU-to-GPU bandwidth", value: "1.8 TB/s" },
      { label: "Total NVLink bandwidth", value: "14.4 TB/s" },
      { label: "Networking bandwidth", value: "1.6 TB/s" },
    ],
  },
];

export const specFootnotes = {
  "sparse-dense": "Specification in sparse | dense.",
  sparse: "Specification in sparse. Dense is ½ the sparse spec shown.",
  "vs-blackwell": "vs. NVIDIA Blackwell.",
} as const;

/** NVIDIA HGX table footnote 4 (verbatim). */
export const oemNote = "CPU and memory specs are defined by OEM offerings.";

/** Hero callouts around the GPU. Labels match NVIDIA's HGX B300 table [1]. */
export const heroCallouts = [
  { value: "8x", unit: "Blackwell Ultra SXM", label: "Form factor" },
  { value: "2.1", unit: "TB", label: "Total memory" },
  { value: "144", unit: "PFLOPS", label: "FP4 Tensor Core, sparse" },
  { value: "14.4", unit: "TB/s", label: "Total NVLink bandwidth" },
];

/* ------------------------------------------------------------------ */
/* Performance: HGX B300 vs HGX B200, same NVIDIA table [1]           */
/* ------------------------------------------------------------------ */

export const comparisons = [
  { label: "Total memory", b300: 2.1, b200: 1.4, unit: "TB", decimals: 1 },
  { label: "FP4 Tensor Core, dense", b300: 108, b200: 72, unit: "PFLOPS", decimals: 0 },
  { label: "Networking bandwidth", b300: 1.6, b200: 0.8, unit: "TB/s", decimals: 1 },
  { label: "Attention performance", b300: 2, b200: 1, unit: "x", decimals: 0 },
];

/** Rows that are equal or lower on HGX B300, for an honest picture [1]. */
export const unchanged = [
  { label: "FP8/FP6 Tensor Core", b300: "72 PFLOPS", b200: "72 PFLOPS" },
  { label: "FP16/BF16 Tensor Core", b300: "36 PFLOPS", b200: "36 PFLOPS" },
  { label: "NVLink GPU-to-GPU", b300: "1.8 TB/s", b200: "1.8 TB/s" },
  { label: "FP64/FP64 Tensor Core", b300: "10 TFLOPS", b200: "296 TFLOPS" },
];

/* ------------------------------------------------------------------ */
/* Workloads: qualitative copy; numbers only from specGroups          */
/* ------------------------------------------------------------------ */

export const workloads = [
  {
    id: "training",
    tab: "Training",
    title: "Pre-training and continued training",
    body: "Keep long runs on hardware that is yours for the term. Eight Blackwell Ultra GPUs share one NVLink domain, and FP8 and FP4 Tensor Cores support low-precision training recipes.",
    points: [
      "Single-tenant nodes for the whole contract",
      "Fifth-generation NVLink across all eight GPUs",
      "Root access to set up your own stack and schedulers",
    ],
    figures: [
      { value: "14.4 TB/s", label: "Total NVLink bandwidth" },
      { value: "72 PFLOPS", label: "FP8/FP6 Tensor Core, sparse" },
    ],
  },
  {
    id: "finetuning",
    tab: "Fine-tuning",
    title: "Fine-tuning and post-training",
    body: "Adapt foundation models to your own data on dedicated hardware. With 2.1 TB of memory per system, larger checkpoints and batch sizes fit on a single node.",
    points: [
      "Your data stays on hardware no one else uses",
      "Room for large models, optimizer state and long sequences",
      "Monthly terms for project-length engagements",
    ],
    figures: [
      { value: "2.1 TB", label: "Total memory" },
      { value: "36 PFLOPS", label: "FP16/BF16 Tensor Core, sparse" },
    ],
  },
  {
    id: "inference",
    tab: "Inference & reasoning",
    title: "Production inference and reasoning",
    body: "Serve reasoning and long-context models at FP4. Blackwell Ultra doubles attention performance over Blackwell, which matters most as context windows grow.",
    points: [
      "FP4 Tensor Cores for low-precision serving",
      "2x attention performance vs. NVIDIA Blackwell",
      "Capacity you hold, not capacity you queue for",
    ],
    figures: [
      { value: "144 PFLOPS", label: "FP4 Tensor Core, sparse" },
      { value: "2x", label: "Attention vs. Blackwell" },
    ],
  },
  {
    id: "research",
    tab: "Research",
    title: "Research and experimentation",
    body: "Run benchmarks, ablations and new architectures without virtualization getting in the way of measurement. You control the whole stack, from drivers to frameworks.",
    points: [
      "Bare-metal access for profiling and tuning",
      "Repeatable environment for the length of the term",
      "Scale out over the system's networking fabric",
    ],
    figures: [
      { value: "1.6 TB/s", label: "Networking bandwidth" },
      { value: "1.8 TB/s", label: "NVLink GPU-to-GPU" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Infrastructure: NeoCloudz claims [3]                               */
/* ------------------------------------------------------------------ */

export const facilityStats = [
  { value: "Tier III", label: "U.S. data centers" },
  { value: "Rated 3", label: "TIA-942" },
  { value: "Type I", label: "SOC 2" },
  { value: "99.99%", label: "Uptime SLA" },
];

export const facilityFeatures: { icon: "network" | "storage" | "power" | "flag"; title: string; body: string }[] = [
  { icon: "network", title: "InfiniBand networking", body: "High-throughput, low-latency fabric between nodes." },
  { icon: "storage", title: "WEKA storage", body: "High-performance storage for training data and checkpoints." },
  { icon: "power", title: "Powered by DigiPowerX", body: "Energy-optimized power for dense GPU deployments." },
  { icon: "flag", title: "U.S.-owned, U.S.-based", body: "Infrastructure owned and operated in the United States." },
];

/** Partner logos as shown on the NeoCloudz landing page [3]. */
export const partners = [
  { name: "NVIDIA", src: "/images/brand/nvidia.png", width: 360, height: 67 },
  { name: "Supermicro", src: "/images/brand/supermicro.png", width: 360, height: 183 },
  { name: "DigiPowerX", src: "/images/brand/digipowerx.png", width: 360, height: 66 },
];

/* ------------------------------------------------------------------ */
/* Rental terms (banner: Monthly & Long-Term Rentals)                 */
/* ------------------------------------------------------------------ */

export const terms = [
  {
    name: "Monthly",
    lead: "Flexible capacity for defined projects.",
    points: [
      "Proofs of concept and evaluations",
      "Project-length fine-tuning and research",
      "Bursts on top of existing capacity",
    ],
  },
  {
    name: "Long-term",
    lead: "Reserved capacity for sustained workloads.",
    points: [
      "Multi-month training programs",
      "Production inference with predictable cost",
      "Capacity planned around your roadmap",
    ],
  },
];

export const steps = [
  { title: "Share your requirements", body: "GPU count, timeline, term and the workloads you plan to run." },
  { title: "Confirm capacity", body: "We confirm availability and quote for your configuration and term." },
  { title: "Get your hardware", body: "Your dedicated B300 nodes are provisioned and handed over with root access." },
  { title: "Run and scale", body: "Build on your own stack, and talk to us when you need more capacity." },
];
