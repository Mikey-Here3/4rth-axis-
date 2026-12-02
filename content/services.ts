/**
 * 4RTH AXIS — Core Services catalog.
 * Drives the homepage services showcase, navbar mega menu, /services, and /services/[slug].
 * Services are positioned strictly as tailored engineering capabilities.
 */

export type ServiceIcon =
  | "globe"
  | "smartphone"
  | "layout-dashboard"
  | "code"
  | "pen-tool";

export type Service = {
  slug: string;
  code: string;
  title: string;
  short: string;
  icon: ServiceIcon;
  tagline: string;
  purpose: string;
  heroTitle: string;
  heroText: string;
  problem: { title: string; points: string[] };
  solution: { title: string; points: string[] };
  capabilities: { title: string; text: string }[];
  useCases: string[];
  deliverables: string[];
  tech: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "web-application-development",
    code: "01",
    title: "Web Application Development",
    short:
      "Custom browser-based applications, portals, and operational dashboards engineered around your workflows.",
    icon: "globe",
    tagline: "Structured web platforms built for daily business execution.",
    purpose:
      "Web applications give teams, administrators, and customers a reliable, centralized workspace accessible from any device — eliminating fragmented spreadsheets and disconnected tools.",
    heroTitle: "Custom web applications engineered for real business operations.",
    heroText:
      "We design and engineer secure, responsive web platforms — from customer management portals and online booking systems to custom SaaS applications and internal admin tools.",
    problem: {
      title: "Generic websites and spreadsheets cannot carry operational weight.",
      points: [
        "Teams coordinate across dozens of disconnected spreadsheets and chat threads",
        "Off-the-shelf SaaS tools force staff into awkward workarounds and recurring per-seat fees",
        "Managers lack real-time visibility into orders, tasks, approvals, or customer requests",
      ],
    },
    solution: {
      title: "Browser-based software built around how your teams work.",
      points: [
        "Role-based portals for staff, administrators, managers, and customers",
        "Fast, responsive interfaces built with TypeScript, React, and Next.js",
        "Clean relational databases and APIs ready to connect with existing tools",
      ],
    },
    capabilities: [
      {
        title: "Business Management Dashboards",
        text: "Real-time operational views uniting KPIs, branch performance, approvals, and daily activity.",
      },
      {
        title: "Customer Management Portals",
        text: "Self-service client portals for orders, service requests, documents, invoices, and status tracking.",
      },
      {
        title: "Administrative Management Systems",
        text: "Structured internal control panels with role-based permissions, audit logs, and reporting.",
      },
      {
        title: "Employee Management Applications",
        text: "Centralized portals for attendance, task assignments, leave requests, and internal records.",
      },
      {
        title: "Online Booking Platforms",
        text: "Availability scheduling, slot reservations, automated confirmations, and calendar coordination.",
      },
      {
        title: "Custom SaaS Applications",
        text: "Multi-tenant web products engineered with workspace isolation, onboarding flows, and subscription support.",
      },
    ],
    useCases: [
      "Business Management Dashboards",
      "Customer Management Portals",
      "Administrative Management Systems",
      "Employee Management Applications",
      "Online Booking Platforms",
      "Operational Management Portals",
      "Custom SaaS Applications",
    ],
    deliverables: [
      "Workflow & role architecture specification",
      "Responsive web application codebase",
      "Relational database schema & APIs",
      "Role-based access control & security",
      "Deployment & handover documentation",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    faqs: [
      {
        q: "What is the difference between a business website and a web application?",
        a: "A website presents information publicly. A web application handles active operations — user logins, role permissions, data entry, workflows, billing, dashboards, and real-time reporting.",
      },
      {
        q: "Are these solutions pre-built templates or customized?",
        a: "Every web application is tailored to your operational workflows, data fields, user roles, and business rules rather than forcing you into a rigid template.",
      },
      {
        q: "Can the web application integrate with our existing tools?",
        a: "Yes. We design clean APIs and webhooks to exchange data with accounting tools, payment gateways, email services, or existing internal databases.",
      },
    ],
  },
  {
    slug: "mobile-application-development",
    code: "02",
    title: "Mobile Application Development",
    short:
      "Android and iOS applications that connect field teams, staff, service providers, and customers to your systems.",
    icon: "smartphone",
    tagline: "Operational mobility for staff, partners, and customers.",
    purpose:
      "Mobile applications extend your business systems directly into the hands of field staff, store operators, service providers, and customers — synchronized in real time with your central database.",
    heroTitle: "Mobile applications built for operational speed and customer convenience.",
    heroText:
      "We build dependable Android and iOS applications for customer engagement, employee field operations, service providers, and mobile business management.",
    problem: {
      title: "Operations stall when workflows are locked to desktop desks.",
      points: [
        "Field staff, drivers, or technicians rely on manual paper logs and phone calls",
        "Customers struggle with slow mobile browsers instead of dedicated booking or tracking apps",
        "Updates made outside the office take hours or days to reach central records",
      ],
    },
    solution: {
      title: "Connected mobile apps synced to one operational core.",
      points: [
        "Cross-platform iOS and Android builds with responsive, native-feeling interfaces",
        "Instant synchronization with web admin dashboards and backend databases",
        "Push notifications, offline-aware caching, and role-specific views",
      ],
    },
    capabilities: [
      {
        title: "Android & iOS Applications",
        text: "Cross-platform mobile apps engineered with Flutter or React Native from a unified codebase.",
      },
      {
        title: "Business Operation Applications",
        text: "Mobile tools for managers and floor staff to monitor stock, approve requests, and track activity.",
      },
      {
        title: "Customer Applications",
        text: "Clean customer-facing apps for ordering, appointment booking, notifications, and account access.",
      },
      {
        title: "Service Provider Applications",
        text: "Job acceptance, route/schedule tracking, completion updates, and customer verification for field teams.",
      },
      {
        title: "Employee Applications",
        text: "Attendance check-ins, shift visibility, task checklists, and leave or expense submissions.",
      },
      {
        title: "Mobile Management Platforms",
        text: "Companion mobile consoles paired with desktop administrative systems for real-time oversight.",
      },
    ],
    useCases: [
      "Android Applications",
      "iOS Applications",
      "Business Operation Applications",
      "Customer Applications",
      "Service Provider Applications",
      "Employee Applications",
      "Mobile Management Platforms",
    ],
    deliverables: [
      "Interactive mobile flow prototypes",
      "Android & iOS application builds",
      "Backend API & push notification integration",
      "Role-specific authentication & sync",
      "Store release preparation & guidance",
    ],
    tech: ["Flutter", "React Native", "Swift", "Kotlin", "Node.js", "PostgreSQL"],
    faqs: [
      {
        q: "Should we build separate native apps or cross-platform?",
        a: "For most business operations and customer applications, Flutter or React Native delivers strong performance across both Android and iOS while reducing maintenance overhead.",
      },
      {
        q: "Can a mobile app connect to our existing web dashboard?",
        a: "Yes. We build unified backend APIs so web administrators and mobile users always read and update the same real-time database.",
      },
      {
        q: "Can mobile apps support field staff with unreliable internet?",
        a: "Yes, we can architect local queuing and background sync so field updates are captured safely and synchronized once connectivity returns.",
      },
    ],
  },
  {
    slug: "business-management-systems",
    code: "03",
    title: "Business Management Systems",
    short:
      "Centralized software architecture for managing daily operations, records, inventory, billing, HR, and customers.",
    icon: "layout-dashboard",
    tagline: "One structured operational backbone replacing fragmented tools.",
    purpose:
      "Business management systems unify critical daily functions — admissions, stock, sales, invoicing, staff, and customer records — into one organized environment tailored to your business rules.",
    heroTitle: "Centralized business software designed around how your organization runs.",
    heroText:
      "From School and Inventory Management Systems to POS, ERP, CRM, HR, and Billing platforms, we engineer cohesive management systems tailored to your operational workflows.",
    problem: {
      title: "Fragmented registers and disconnected apps slow down every department.",
      points: [
        "Billing, inventory, attendance, and customer records live in separate files that never match",
        "Manual reconciliation wastes hours every week and introduces costly human error",
        "Growing businesses outgrow paper logs and basic spreadsheets faster than teams can adapt",
      ],
    },
    solution: {
      title: "Modular management systems engineered for clarity and control.",
      points: [
        "Single centralized database shared across counters, offices, and branches",
        "Automated billing, stock adjustments, attendance logs, and reporting summaries",
        "Configurable roles so every department sees only what it needs to act",
      ],
    },
    capabilities: [
      {
        title: "School & Institute Management Systems",
        text: "Tailored student records, admissions, attendance, fee vouchers, and examination workflows.",
      },
      {
        title: "Inventory & Stock Management",
        text: "Real-time stock tracking, reorder thresholds, batch/warehouse transfers, and supplier ledgers.",
      },
      {
        title: "Point of Sale (POS) Systems",
        text: "Fast counter checkout, receipt printing, discount rules, shift closing, and live stock deduction.",
      },
      {
        title: "ERP & CRM Solutions",
        text: "Integrated cross-department resource planning, lead pipelines, and account history management.",
      },
      {
        title: "HR & Employee Management",
        text: "Staff directories, attendance logs, leave tracking, role assignments, and payroll summaries.",
      },
      {
        title: "Billing & Invoice Management",
        text: "Automated invoice generation, payment tracking, overdue reminders, and financial summaries.",
      },
    ],
    useCases: [
      "School & Institute Management Systems",
      "Inventory Management Systems",
      "Point of Sale (POS) Systems",
      "Enterprise Resource Planning (ERP)",
      "Customer Relationship Management (CRM)",
      "HR & Employee Management Systems",
      "Billing & Invoice Management Systems",
    ],
    deliverables: [
      "Operational workflow & database design",
      "Custom management system modules",
      "Role-based staff & admin access",
      "Automated reporting & PDF/CSV exports",
      "Staff onboarding & system training",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL", "AWS"],
    faqs: [
      {
        q: "Are these ready-made commercial products we buy off the shelf?",
        a: "No. These are capability domains we custom-engineer around your actual operational workflow, fee structures, inventory rules, or branch hierarchy.",
      },
      {
        q: "Can we start with core modules and add more later?",
        a: "Yes. We structure every management system modularly — for example starting with Inventory and POS, then expanding to supplier portals or multi-branch analytics.",
      },
      {
        q: "How do you protect sensitive business and financial records?",
        a: "We enforce role-based permissions, encrypted transport, audit logs, and secure database backups.",
      },
    ],
  },
  {
    slug: "custom-software-development",
    code: "04",
    title: "Custom Software Development",
    short:
      "Bespoke software engineered from first principles for unique organizational processes and complex integrations.",
    icon: "code",
    tagline: "Purpose-built engineering when standard software falls short.",
    purpose:
      "When your competitive advantage or compliance rules depend on specialized workflows that commercial tools cannot support, custom software turns unique operations into dependable infrastructure.",
    heroTitle: "Custom software engineered around your exact workflows and requirements.",
    heroText:
      "We architect and build industry-specific software, workflow automation systems, internal tools, and integrated platforms tailored directly to your business logic.",
    problem: {
      title: "Forcing unique operations into generic software creates hidden costs.",
      points: [
        "Teams pay for bloated tools while still using manual spreadsheets for the core workflow",
        "Disconnected legacy databases require manual copying between departments",
        "Unique approval chains, pricing calculations, or compliance rules cannot fit standard templates",
      ],
    },
    solution: {
      title: "Clean, bespoke engineering built to match your domain logic.",
      points: [
        "Domain-driven software modeling tailored to your terminology and rules",
        "Automated workflows replacing repetitive manual coordination and data entry",
        "Clean API integrations unifying separate tools into one dependable pipeline",
      ],
    },
    capabilities: [
      {
        title: "Industry-Specific Software",
        text: "Bespoke platforms crafted for clinics, logistics operators, institutes, and specialized service firms.",
      },
      {
        title: "Workflow Automation Systems",
        text: "Event-driven task routing, approval chains, notifications, and automated document generation.",
      },
      {
        title: "Business Process Management",
        text: "Structured tracking across multi-step operational pipelines with clear accountability.",
      },
      {
        title: "Internal Management Software",
        text: "Custom back-office workspaces built exclusively for your internal staff and operations teams.",
      },
      {
        title: "Database-Driven Applications",
        text: "High-integrity relational systems handling complex records, search, filtering, and reporting.",
      },
      {
        title: "Custom Integrated Platforms",
        text: "Middleware and unified interfaces bridging web, mobile, billing, and external service APIs.",
      },
    ],
    useCases: [
      "Industry-Specific Software",
      "Workflow Automation Systems",
      "Business Process Management",
      "Internal Management Software",
      "Database-Driven Applications",
      "Custom Integrated Platforms",
    ],
    deliverables: [
      "Technical architecture & data model blueprint",
      "Custom application & API codebase",
      "Automated workflow & integration layer",
      "Automated test suite & security hardening",
      "Full source-code handover & documentation",
    ],
    tech: ["TypeScript", "Node.js", "Python", "PostgreSQL", "Docker", "AWS"],
    faqs: [
      {
        q: "How do we know whether we need custom software instead of off-the-shelf tools?",
        a: "During our Discover and Strategize stages, we review your workflows honestly. If an existing tool fits well, we will tell you; if custom engineering solves costly bottlenecks, we scope the right build.",
      },
      {
        q: "Do we retain ownership of the custom software built for us?",
        a: "Yes. Custom software engineered for your engagement belongs to your organization upon agreed delivery milestones.",
      },
      {
        q: "Can you modernize or replace an older internal system?",
        a: "Yes. We map legacy data structures, plan safe migration paths, and transition teams without disrupting daily operations.",
      },
    ],
  },
  {
    slug: "ui-ux-product-engineering",
    code: "05",
    title: "UI/UX & Product Engineering",
    short:
      "Intuitive operational interfaces, dashboard systems, interactive prototypes, and structured frontend architecture.",
    icon: "pen-tool",
    tagline: "Clarity and usability engineered into every screen and workflow.",
    purpose:
      "Software only delivers ROI if people actually adopt it without errors. UI/UX & Product Engineering bridges operational research, design systems, and clean frontend code.",
    heroTitle: "Intuitive interfaces and product architecture built for everyday users.",
    heroText:
      "We research user tasks, design structured dashboards and design systems, prototype workflows early, and engineer fast, accessible interfaces.",
    problem: {
      title: "Complex business software fails when interfaces slow users down.",
      points: [
        "Cluttered screens cause staff mistakes, slow onboarding, and frustration",
        "Inconsistent components make every new feature harder to learn and maintain",
        "Building straight to code without validating flows leads to expensive rework",
      ],
    },
    solution: {
      title: "Evidence-led UX connected directly to component engineering.",
      points: [
        "Task-first interface layouts optimized for real operational speed",
        "Interactive prototypes reviewed with stakeholders before engineering investment",
        "Tokenized design systems mapped cleanly to production React/Next.js components",
      ],
    },
    capabilities: [
      {
        title: "Product Interface Design",
        text: "Clean, structured screens balancing information density with effortless readability.",
      },
      {
        title: "Dashboard Design",
        text: "Actionable tables, operational status views, filters, and clear performance hierarchies.",
      },
      {
        title: "Application Prototyping",
        text: "Clickable interactive flows to validate navigation, forms, and edge cases before build.",
      },
      {
        title: "User Experience Research",
        text: "Task observation and stakeholder interviews uncovering where staff lose time.",
      },
      {
        title: "Design Systems",
        text: "Reusable tokens, typography scales, form patterns, and component libraries.",
      },
      {
        title: "Interface Engineering",
        text: "Accessible, responsive frontend builds adhering to semantic HTML and WCAG contrast.",
      },
    ],
    useCases: [
      "Product Interface Design",
      "Dashboard Design",
      "Application Prototyping",
      "User Experience Research",
      "Design Systems",
      "Interface Engineering",
    ],
    deliverables: [
      "User workflow & navigation maps",
      "Interactive Figma prototypes",
      "Component & token design system",
      "Accessible frontend UI implementation",
      "Usability review & refinement",
    ],
    tech: ["Figma", "React", "Next.js", "TypeScript", "Tailwind CSS"],
    faqs: [
      {
        q: "Can we engage 4RTH AXIS for UI/UX design and prototyping before full engineering?",
        a: "Yes. Many organizations start with a discovery and interactive prototyping phase to validate scope and interfaces before committing to full development.",
      },
      {
        q: "Can you redesign an existing internal tool that feels outdated or hard to use?",
        a: "Yes. We audit existing user journeys, simplify screens around core tasks, and rebuild the interface cleanly without losing underlying data.",
      },
      {
        q: "Do your designs cover mobile and tablet responsiveness?",
        a: "Every design system and interface we build is engineered to work smoothly across mobile phones, tablets, laptops, and large monitors.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
