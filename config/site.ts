/**
 * 4RTH AXIS — Central site configuration, navigation, messaging, and verified environment bindings.
 * All domain-specific services, solutions, and industries live in /content.
 */

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");

export const siteConfig = {
  name: "4RTH AXIS",
  legalName: "4RTH AXIS",
  url: rawSiteUrl || "http://localhost:3000",
  hasConfiguredDomain: Boolean(rawSiteUrl),
  tagline: "Intelligent Systems. Real Business Impact.",
  description:
    "4RTH AXIS is a digital systems and custom software engineering company helping businesses automate operations, centralize workflows, and build scalable web and mobile applications.",
  supportingMessage:
    "We design and develop digital systems, custom software, and connected applications that simplify operations, empower businesses, and create opportunities for sustainable growth.",
  keywords: [
    "4RTH AXIS",
    "custom software development",
    "business management systems",
    "web application development",
    "mobile application development",
    "school management system",
    "inventory management system",
    "POS and retail systems",
    "ERP and CRM solutions",
    "UI/UX and product engineering",
    "workflow automation software",
  ],
  ogImage: "/og.png",
  /**
   * Verified contact details should be provided via environment variables or updated
   * directly once finalized. Empty strings ensure unverified details are never published.
   */
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "",
    phoneHref: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim()
      ? `tel:${process.env.NEXT_PUBLIC_CONTACT_PHONE.replace(/[^+\d]/g, "")}`
      : "",
    address: process.env.NEXT_PUBLIC_OFFICE_ADDRESS?.trim() || "",
    hours: process.env.NEXT_PUBLIC_BUSINESS_HOURS?.trim() || "",
    responseNote: "Every project inquiry is reviewed by our engineering and systems team.",
  },
  social: [] as { label: string; href: string; icon: string }[],
} as const;

export type SiteConfig = typeof siteConfig;

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", mega: true },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const megaMenuFeature = {
  eyebrow: "Systems Engineering",
  title: "Built around your real operational workflows.",
  text: "Custom web apps, mobile applications, and centralized management systems designed to replace fragmented manual processes.",
  href: "/solutions",
  cta: "Explore solutions",
};

export const ctas = {
  nav: { label: "Discuss Your Project", href: "/contact" },
  heroPrimary: { label: "Explore Our Solutions", href: "/solutions" },
  heroSecondary: { label: "Start a Project", href: "/contact" },
  final: { label: "Let's Build Something Better", href: "/contact" },
  services: { label: "Explore Services", href: "/services" },
};

/* ------------------------------------------------------------------ */
/* Home Page Copy                                                      */
/* ------------------------------------------------------------------ */

export const hero = {
  eyebrow: "4RTH AXIS · Digital Systems & Custom Software",
  title: "Transforming Business Operations Through Intelligent Digital Systems.",
  subtitle:
    "From custom business software to powerful web and mobile applications, we engineer digital solutions that help organizations operate smarter, work faster, and grow with confidence.",
  pillars: [
    "Custom Web & Mobile Apps",
    "Centralized Management Systems",
    "Operational Workflow Automation",
  ],
};

export const introduction = {
  eyebrow: "From Manual Operations to Intelligent Systems",
  title: "Software engineered around how your business actually operates.",
  lead: "4RTH AXIS is a digital systems and custom software solutions partner. We do not simply build standalone websites — we engineer connected software infrastructure tailored to real operational requirements.",
  body: "Many growing organizations still rely on disconnected spreadsheets, paper registers, messaging threads, and manual handoffs. We map those bottlenecks and replace them with structured web platforms, mobile tools, and unified databases that give leaders clarity and control.",
  outcomes: [
    "Automate repetitive business processes",
    "Manage daily operations more efficiently",
    "Centralize business information across teams",
    "Monitor performance and activities in real time",
    "Reduce manual administrative work",
    "Improve operational visibility and accountability",
    "Manage employees, customers, products, and services",
    "Build scalable digital infrastructure for growth",
  ],
  contrast: [
    {
      before: "Scattered spreadsheets, manual registers, and duplicate data entry",
      after: "Unified database with role-based portals and real-time sync",
    },
    {
      before: "Delayed reporting and blind spots across branches or departments",
      after: "Live operational dashboards and auditable activity logs",
    },
    {
      before: "Rigid off-the-shelf tools that force teams into workarounds",
      after: "Custom-engineered workflows shaped around your exact processes",
    },
  ],
};

export const whyFourthAxis = {
  eyebrow: "Why 4RTH AXIS",
  title: "Engineering digital solutions for real-world operational challenges.",
  subtitle:
    "Technology only creates value when it fits the way people work. Every system we design begins with operational clarity before a single line of code is written.",
  differentiators: [
    {
      id: "business-first",
      icon: "briefcase",
      title: "Business-First Approach",
      text: "We analyze your workflows, bottlenecks, team roles, and daily constraints before proposing architecture or interfaces.",
    },
    {
      id: "tailored-engineering",
      icon: "code",
      title: "Tailored Software Engineering",
      text: "Instead of forcing generic templates onto unique operations, we engineer systems matched to your exact business rules.",
    },
    {
      id: "scalable-architecture",
      icon: "layers",
      title: "Scalable Architecture",
      text: "Modular backends, clean relational schemas, and structured APIs built to expand cleanly as branches, users, and data grow.",
    },
    {
      id: "intuitive-ux",
      icon: "layout-dashboard",
      title: "Intuitive User Experiences",
      text: "Clear, fast interfaces designed for everyday staff, administrators, and customers — minimizing training friction and errors.",
    },
    {
      id: "integrated-systems",
      icon: "workflow",
      title: "Integrated Digital Solutions",
      text: "Web portals, mobile apps, billing, inventory, and reporting engineered to share a single source of truth.",
    },
    {
      id: "long-term-partner",
      icon: "handshake",
      title: "Long-Term Technology Partnership",
      text: "We stay involved beyond launch to refine workflows, introduce new capabilities, and keep your digital foundation dependable.",
    },
  ],
};

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    phase: "Operational Analysis",
    text: "Understand business needs, daily workflows, operational bottlenecks, and stakeholder requirements.",
    outputs: ["Workflow mapping", "Pain-point audit", "Requirement brief"],
  },
  {
    step: "02",
    title: "Strategize",
    phase: "System Blueprint",
    text: "Define the system architecture, data model, scope, user roles, and technical delivery plan.",
    outputs: ["System architecture", "Module scope", "Delivery roadmap"],
  },
  {
    step: "03",
    title: "Design",
    phase: "Interface & UX",
    text: "Create intuitive interfaces, dashboards, and interactive prototypes validated around real user tasks.",
    outputs: ["Information architecture", "UI design system", "Interactive prototypes"],
  },
  {
    step: "04",
    title: "Develop",
    phase: "Software Engineering",
    text: "Engineer the web application, mobile apps, APIs, database logic, and automated workflows with rigorous testing.",
    outputs: ["Production codebase", "Role & data security", "Automated testing"],
  },
  {
    step: "05",
    title: "Deploy",
    phase: "Launch & Onboarding",
    text: "Deliver and launch the solution into production with clean data migration, monitoring, and team onboarding.",
    outputs: ["Cloud deployment", "Data transition", "Team walkthrough"],
  },
  {
    step: "06",
    title: "Evolve",
    phase: "Continuous Improvement",
    text: "Improve and support the solution as your organization scales, adds departments, or refines operations.",
    outputs: ["Ongoing support", "Feature expansion", "Performance tuning"],
  },
];

export const engineeringCapabilities = {
  eyebrow: "Engineering Stack & Foundations",
  title: "Proven technologies selected for reliability and maintainability.",
  subtitle:
    "We build on modern, widely adopted web, mobile, database, and cloud technologies so your software remains fast, secure, and maintainable over the long term.",
  groups: [
    {
      label: "Web & Interfaces",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      label: "Backend & Data",
      items: ["Node.js", "Python", "PostgreSQL", "MongoDB"],
    },
    {
      label: "Mobile Apps",
      items: ["Flutter", "React Native", "Swift", "Kotlin"],
    },
    {
      label: "Cloud & Infrastructure",
      items: ["AWS", "Google Cloud", "Vercel", "Docker"],
    },
    {
      label: "Product Design",
      items: ["Figma", "GitHub"],
    },
  ],
};

export const finalCta = {
  eyebrow: "Intelligent Systems. Real Business Impact.",
  title: "Your Business Deserves a Smarter Digital Foundation.",
  text: "Let's turn your operational challenges into practical digital solutions.",
};

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const footer = {
  mission:
    "4RTH AXIS designs and engineers intelligent digital systems, business management software, custom web applications, and mobile applications that help organizations work smarter.",
  columns: [
    {
      title: "Navigation",
      links: [
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "Solutions", href: "/solutions" },
        { label: "Industries", href: "/industries" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Core Services",
      links: [
        { label: "Web Application Development", href: "/services/web-application-development" },
        { label: "Mobile Application Development", href: "/services/mobile-application-development" },
        { label: "Business Management Systems", href: "/services/business-management-systems" },
        { label: "Custom Software Development", href: "/services/custom-software-development" },
        { label: "UI/UX & Product Engineering", href: "/services/ui-ux-product-engineering" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "Education Solutions", href: "/solutions#education" },
        { label: "Retail & Inventory", href: "/solutions#retail-inventory" },
        { label: "Business Operations", href: "/solutions#business-operations" },
        { label: "Service Management", href: "/solutions#service-management" },
        { label: "Custom Solutions", href: "/solutions#custom-solutions" },
      ],
    },
    {
      title: "Resources & Legal",
      links: [
        { label: "Start a Project", href: "/contact" },
        { label: "Solution Concepts", href: "/work" },
        { label: "FAQ", href: "/faq" },
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Cookie Policy", href: "/cookie-policy" },
      ],
    },
  ],
};
