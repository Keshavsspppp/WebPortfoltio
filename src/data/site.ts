/**
 * Every string on the site lives here. Swap these values and the whole
 * portfolio re-skins itself — no component edits required.
 */

export const profile = {
  name: "Keshav Prasad",
  shortName: "Keshav",
  initials: "KP",
  role: "Full-Stack Developer",
  subRole: "Competitive Programmer · ML",
  location: "Raipur, IN · Remote",
  timezone: "IST",
  status: "Open to internships & full-time",
  email: "keshavssp04@gmail.com",
  headline: ["FULL-STACK", "SYSTEMS", "ALGORITHMS"],
  intro:
    "I build full-stack systems and care about the layer most people skip — caching, allocation, and the algorithms underneath. Six shipped projects, a competitive-programming habit, and enough ML to know when a model is the wrong answer.",
  about: [
    "Full-stack developer from Raipur, building for the web since 2023. The projects I keep coming back to are infrastructure-shaped: an in-memory cache with pluggable eviction policies, a self-hosted image CDN with a two-layer cache, an order-allocation engine that commits a whole cart or none of it.",
    "The other half of my time goes to competitive programming — 1679 on LeetCode, 1669 peak on CodeChef. DSA is not a side quest; it is where the instinct for the first half comes from.",
  ],
  resumeUrl:
    "https://drive.google.com/drive/folders/1mG4MuRKFcz0paGOvU0wNyhtE-B0ttSNJ?usp=sharing",
};

export const stats = [
  { value: "03", label: "Years building", sub: "since 2023" },
  { value: "40", label: "Public repos", sub: "on GitHub" },
  { value: "1679", label: "LeetCode", sub: "contest rating" },
  { value: "1669", label: "CodeChef", sub: "peak rating" },
];

export const navItems = [
  { label: "Home", ariaLabel: "Go to the top of the page", link: "#home" },
  { label: "Work", ariaLabel: "See selected work", link: "#work" },
  { label: "About", ariaLabel: "Read about me", link: "#about" },
  { label: "Craft", ariaLabel: "See what I build", link: "#craft" },
  { label: "Certs", ariaLabel: "See my certifications", link: "#certs" },
  { label: "Contact", ariaLabel: "Get in touch", link: "#contact" },
];

/** Order matters: SiteChrome's dock buttons read socials[0] (GitHub) and [1] (LinkedIn). */
export const socials = [
  { label: "GitHub", link: "https://github.com/Keshavsspppp" },
  { label: "LinkedIn", link: "https://www.linkedin.com/in/keshavprasad-ai/" },
  { label: "LeetCode", link: "https://leetcode.com/u/vCtAUvUZ5B/" },
];

export type Project = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  year: string;
  role: string;
  summary: string;
  stack: string[];
  metric: { value: string; label: string };
  accent: string;
  image: string;
  /** repository URL */
  href: string;
  /** deployed URL, when there is one — promoted to the primary button */
  live?: string;
};

export const projects: Project[] = [
  {
    id: "snapcdn",
    index: "01",
    title: "SNAPCDN",
    kicker: "Self-hosted image CDN",
    year: "2026",
    role: "Solo full-stack",
    summary:
      "Upload an original once, then ask for any size or format through the URL. The first request resizes, re-encodes and stores the result; every request after is served from cache — 1.6s down to 3ms on the running stack. Magic-byte validation, content-hash dedupe, and HMAC-signed URLs for private assets.",
    stack: ["Express 5", "MongoDB", "Cloudflare R2", "sharp", "Nginx", "Docker"],
    metric: { value: "3ms", label: "cached, from 1.6s" },
    accent: "#2e5dd6",
    image: "/projects/snapcdn.svg",
    href: "https://github.com/Keshavsspppp/SnapCDN",
    live: "https://snap-cdn-kohl.vercel.app",
  },
  {
    id: "polycache",
    index: "02",
    title: "POLYCACHE",
    kicker: "Cache server from scratch",
    year: "2026",
    role: "Solo systems",
    summary:
      "A Redis-inspired in-memory cache with pluggable eviction — LRU, LFU and FIFO all implemented at O(1). Replaying one identical 10,000-event workload through each policy spreads the hit ratio by 49 points, which is the whole point: LRU is the default, not the answer.",
    stack: ["TypeScript", "Node 24", "React", "Vite", "Zero runtime deps"],
    metric: { value: "49pt", label: "hit-ratio spread" },
    accent: "#22d3ee",
    image: "/projects/polycache.svg",
    href: "https://github.com/Keshavsspppp/PolyCache",
    live: "https://polycache.onrender.com/",
  },
  {
    id: "darkstore",
    index: "03",
    title: "DARKSTORE",
    kicker: "Allocation engine",
    year: "2026",
    role: "Solo full-stack",
    summary:
      "Nearest-first order allocation across a dark-store network. It sweeps outward from the drop point and commits the whole cart to the first store that can cover every line in one atomic write — then shows you each store it considered and why it passed or failed.",
    stack: ["Next.js 16", "MongoDB 2dsphere", "Mongoose", "Leaflet", "Zod"],
    metric: { value: "0", label: "oversells under load" },
    accent: "#e2522e",
    image: "/projects/darkstore.svg",
    href: "https://github.com/Keshavsspppp/darkstore-allocation-engine",
    // deployment-specific preview URL — swap for the production alias once set
    live: "https://darkstore-allocation-engine-bnsi-4d13jw2eg.vercel.app/",
  },
  {
    id: "prepwise",
    index: "04",
    title: "PREPWISE AI",
    kicker: "AI study platform",
    year: "2026",
    role: "Solo full-stack",
    summary:
      "Turns static PDF notes into an active learning workspace: note-grounded Q&A over a vector index, quizzes generated from your own material, retention modelled on an Ebbinghaus forgetting curve, a weighted readiness score, and AI-marked mock vivas.",
    stack: ["React 19", "FastAPI", "ChromaDB", "Gemini", "MongoDB"],
    metric: { value: "7", label: "study modules" },
    accent: "#ff5a1f",
    image: "/projects/prepwise.svg",
    href: "https://github.com/Keshavsspppp/PrepWise-AI",
    live: "https://prepwise-web.onrender.com/#/login",
  },
  {
    id: "trackerr",
    index: "05",
    title: "TRACKERR",
    kicker: "Internship tracker",
    year: "2026",
    role: "Solo full-stack",
    summary:
      "A tracker for students running an internship hunt — Google sign-in, transactional reminder mail fired by a daily cron, and a property-based test suite behind the whole thing.",
    stack: ["Next.js 15", "TypeScript", "MongoDB Atlas", "NextAuth", "Vitest"],
    metric: { value: "50", label: "tests passing" },
    accent: "#2e5dd6",
    image: "/projects/trackerr.svg",
    href: "https://github.com/Keshavsspppp/Trackerr",
    live: "https://trackerr-lovat.vercel.app",
  },
  {
    id: "image-editor",
    index: "06",
    title: "IMAGE EDITOR",
    kicker: "Browser-only photo editor",
    year: "2026",
    role: "Solo front-end",
    summary:
      "Upload, edit and download without a byte leaving the browser. Brightness, contrast and grayscale filters, rotate and flip, crop and resize — all painted straight onto a canvas. No backend, no framework, and nothing to install.",
    stack: ["Vanilla JS", "Canvas API", "HTML5", "CSS3", "Vercel"],
    metric: { value: "0", label: "runtime dependencies" },
    accent: "#22d3ee",
    image: "/projects/image-editor.svg",
    href: "https://github.com/Keshavsspppp/Image-Editor",
    live: "https://image-editor-puce-phi.vercel.app/",
  },
];

/**
 * The capability lanes in Craft. These are labels, not links — `projectId` only
 * supplies the hover-marquee art and must match an id in `projects` above (a
 * lane whose id has no match is dropped). The one exception is the DSA lane,
 * which opens `cpProfiles`.
 */
export const services: {
  /** supplies the lane's hover art only */
  projectId: string;
  text: string;
  /** the only interactive lane: opens the competitive-programming profiles */
  opensProfiles?: boolean;
}[] = [
  { projectId: "trackerr", text: "Full-Stack Apps" },
  { projectId: "polycache", text: "Backend Systems" },
  { projectId: "snapcdn", text: "Caching & CDN" },
  { projectId: "prepwise", text: "AI" },
  { projectId: "darkstore", text: "DSA & Algorithms", opensProfiles: true },
];

/** Competitive-programming profiles, behind the DSA & Algorithms lane. */
export const cpProfiles = [
  { label: "LeetCode", link: "https://leetcode.com/u/vCtAUvUZ5B/" },
  { label: "CodeChef", link: "https://www.codechef.com/users/keshavssp04" },
  { label: "Codeforces", link: "https://codeforces.com/profile/keshavssp04" },
  { label: "AtCoder", link: "https://atcoder.jp/users/keshavv" },
];

/**
 * Everywhere that lists every profile — the nav panel and Contact. `socials`
 * is deliberately not widened, because SiteChrome's dock indexes into it by
 * position. LeetCode appears in both source lists, so dedupe by link.
 */
export const allProfiles = [
  ...socials,
  ...cpProfiles.filter(c => !socials.some(s => s.link === c.link)),
];

/** The Toolkit marquee — languages, then frameworks, then data, then infra. */
export const stack = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "C",
  "C++",
  "Python",
  "React.js",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "SQL",
  "MongoDB",
  "Docker",
  "Vercel",
];

/**
 * Every line here traces to a public repo on github.com/Keshavsspppp —
 * keep it that way when editing.
 */
export const skills = [
  {
    title: "Front-end",
    glyph: "◧",
    items: ["React 19", "Next.js App Router", "Tailwind CSS", "Zustand + Recharts", "Canvas · SVG"],
  },
  {
    title: "Back-end",
    glyph: "▣",
    items: ["Node.js", "Express 5", "FastAPI", "REST + SSE", "NextAuth · Clerk · JWT"],
  },
  {
    title: "Systems & Data",
    glyph: "◈",
    items: ["MongoDB + Mongoose", "SQL", "Geospatial (2dsphere)", "Nginx · Cloudflare R2", "Docker · Vercel · Render"],
  },
  {
    title: "Algorithms & ML",
    glyph: "◆",
    items: ["LRU · LFU · FIFO from scratch", "RAG pipelines", "Gemini · Groq", "ChromaDB + embeddings", "LeetCode 1679 · CodeChef 1669"],
  },
];

export const timeline = [
  {
    period: "JUL 2026 — NOW",
    role: "Open-Source Contributor",
    org: "CodeTriage · Open Source · Remote",
    note: "Triaging and fixing open issues across maintained OSS repositories via CodeTriage.",
  },
  {
    period: "JUN — JUL 2026",
    role: "Full Stack Developer Intern",
    org: "ElevanceSkills · Internship · Remote",
    note: "Built and shipped features for production web applications.",
  },
  {
    period: "JUN — JUL 2026",
    role: "Open-Source Contributor",
    org: "EduLinkUp · Part-time · Remote",
    note: "Contributed to ELUSOC 2026 across the MERN stack — implemented features and resolved issues alongside the project team.",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  /** verification / credential URL — renders the "Verify" link when present */
  href?: string;
};

/** Newest first. An empty array hides the whole section. */
export const certifications: Certification[] = [
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp · 300 hrs",
    date: "JUL 2026",
    href: "https://www.freecodecamp.org/certification/fcc-c32f9790-f227-4a1c-8ae3-5c2832edc34f/responsive-web-design-v9",
  },
  {
    title: "Complete Web Development Course",
    issuer: "Udemy · Hitesh Choudhary · 100 hrs",
    date: "MAY 2026",
    href: "https://ude.my/UC-cd688528-4511-443d-ba27-e3ccaba111ca",
  },
  {
    title: "Data Science, ML, DL & NLP Bootcamp",
    issuer: "Udemy · Krish Naik · 99 hrs",
    date: "JAN 2026",
    href: "https://ude.my/UC-c5d2a260-5803-4bd4-84f9-c55bb389727a",
  },
];

