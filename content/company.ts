/**
 * 4RTH AXIS — About, Values, Engineering Philosophy & FAQs.
 * Contains strictly verified company positioning and non-fabricated information.
 */

export const aboutContent = {
  eyebrow: "About 4RTH AXIS",
  heroTitle: "Engineering digital systems that bring clarity to business operations.",
  heroSubtitle:
    "4RTH AXIS is a digital systems and custom software engineering company helping organizations replace manual, fragmented processes with structured, scalable technology.",
  whoWeAre: {
    eyebrow: "Who We Are",
    title: "A software engineering partner built around business operations.",
    paragraphs: [
      "4RTH AXIS designs, engineers, and delivers intelligent digital systems, business management software, custom web applications, and mobile applications for organizations ready to modernize how they work.",
      "We do not position ourselves merely as a website agency. A public website is only one surface — real business efficiency depends on the operational systems behind it: how teams manage customers, track inventory, process billing, schedule services, and oversee daily work.",
    ],
  },
  purpose: {
    eyebrow: "Our Purpose",
    title: "Turn complex business operations into structured digital systems.",
    text: "Across local shops, growing SMEs, schools, clinics, and established companies, capable teams still lose hours every week to manual data entry, disconnected spreadsheets, and fragmented communication. Our purpose is to eliminate that friction through software built around real operational workflows.",
  },
  mission: {
    eyebrow: "Our Mission",
    title: "Simplify operations and build lasting digital capability.",
    text: "We design and develop digital systems, custom software, and connected applications that simplify operations, empower businesses, and create opportunities for sustainable growth.",
  },
  vision: {
    eyebrow: "Our Vision",
    title: "Technology that works quietly and dependably for every team.",
    text: "To be the trusted engineering partner organizations rely on when transitioning from manual operations to clear, integrated, and scalable digital infrastructure.",
  },
  approach: {
    eyebrow: "Our Approach",
    title: "Operational understanding before technical architecture.",
    steps: [
      {
        title: "Start with workflows, not templates",
        text: "We map who uses the system, what decisions they make daily, and where errors or delays occur before designing screens or database tables.",
      },
      {
        title: "Design for everyday adoption",
        text: "Operational software succeeds when floor staff, administrators, and managers can learn it quickly and rely on it under busy conditions.",
      },
      {
        title: "Architect for growth and ownership",
        text: "Clean relational models, modular codebases, and maintainable tech stacks mean your system adapts as your organization adds branches, users, or new lines of business.",
      },
    ],
  },
  values: [
    {
      icon: "briefcase",
      title: "Business-First Thinking",
      text: "Every technical choice is evaluated against operational clarity, staff time saved, and measurable reliability.",
    },
    {
      icon: "shield-check",
      title: "Honest Engineering",
      text: "We recommend practical scopes, avoid unnecessary complexity, and never overpromise capabilities or timelines.",
    },
    {
      icon: "layers",
      title: "Architectural Discipline",
      text: "Clean schemas, well-structured APIs, and maintainable TypeScript/mobile codebases designed for long-term health.",
    },
    {
      icon: "layout-dashboard",
      title: "Usability as Standard",
      text: "Clear navigation, legible data density, and responsive interfaces ensure software supports teams instead of slowing them down.",
    },
    {
      icon: "workflow",
      title: "Connected Systems",
      text: "Web portals, mobile apps, billing, and records belong in one coherent ecosystem rather than disconnected silos.",
    },
    {
      icon: "handshake",
      title: "Long-Term Accountability",
      text: "Launch is the beginning of operational usage. We stay committed to helping your software evolve alongside your business.",
    },
  ],
  thinkingQuotes: [
    {
      kicker: "How We Think About Technology",
      statement: "Software should adapt to your business operations — not force your business into awkward workarounds.",
      detail:
        "Good digital systems reduce cognitive load, remove duplicate manual entry, and make the right operational data available to the right person at the right moment.",
    },
    {
      kicker: "Why Businesses Work With Us",
      statement: "We bridge operational understanding with full-stack product and systems engineering.",
      detail:
        "Whether automating a single workflow or architecting an organization-wide management platform, we focus on practical dependability over superficial features.",
    },
  ],
};

/* --------------------------------- FAQ ------------------------------- */
export type FaqItem = { q: string; a: string };

export const homeFaqs: FaqItem[] = [
  {
    q: "What does 4RTH AXIS specialize in?",
    a: "4RTH AXIS designs and builds custom software, web applications, mobile applications, UI/UX systems, and centralized business management platforms tailored to real operational workflows.",
  },
  {
    q: "Are your business management systems off-the-shelf products?",
    a: "No. Solutions such as School Management, Inventory & POS, ERP, CRM, HR, and Booking Systems are core engineering capabilities that we tailor and build around your specific workflows, user roles, and operational requirements.",
  },
  {
    q: "Who does 4RTH AXIS typically work with?",
    a: "We work with local shops and retail stores, small and medium-sized businesses, schools and educational institutes, service-based businesses, clinics and healthcare organizations, logistics operators, startups, and established enterprises.",
  },
  {
    q: "How do we start a project if we are not sure about the exact technical scope?",
    a: "You only need to share your current operational challenges and goals through our inquiry form. In our Discover and Strategize stages, we help map the workflows, define the required modules, and recommend a clear architecture before development starts.",
  },
  {
    q: "Can our system start small and expand over time?",
    a: "Yes. We architect software modularly so you can launch with core high-priority capabilities — such as inventory and billing or student attendance — and expand smoothly into mobile apps, analytics, or integrations later.",
  },
  {
    q: "What happens after our software launches?",
    a: "Our process includes Deploy and Evolve stages: after launching into production and onboarding your team, we provide ongoing support, maintenance, and feature enhancements as your operations grow.",
  },
];

export const faqCategories: { id: string; label: string; items: FaqItem[] }[] = [
  {
    id: "general",
    label: "Company & Capabilities",
    items: [homeFaqs[0], homeFaqs[1], homeFaqs[2]],
  },
  {
    id: "process",
    label: "Process & Delivery",
    items: [
      homeFaqs[3],
      {
        q: "What are the stages of your engineering process?",
        a: "Every engagement follows six structured stages: Discover, Strategize, Design, Develop, Deploy, and Evolve — keeping operational goals aligned with technical execution.",
      },
      homeFaqs[5],
    ],
  },
  {
    id: "architecture",
    label: "Architecture & Ownership",
    items: [
      homeFaqs[4],
      {
        q: "Can you integrate with existing tools or databases?",
        a: "Yes. We design structured APIs and integration workflows to connect with existing spreadsheets, databases, payment gateways, or third-party platforms where needed.",
      },
      {
        q: "How do you approach interface usability for non-technical staff?",
        a: "Our UI/UX & Product Engineering practice prioritizes clean layouts, minimal clicks for frequent daily actions, and clear validation so staff adopt the software smoothly.",
      },
    ],
  },
];
