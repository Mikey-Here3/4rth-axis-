/**
 * 4RTH AXIS — Illustrative Solution Concepts.
 * Note: Per brand integrity standards, these are clearly marked illustrative
 * software architecture concepts demonstrating how 4RTH AXIS structures systems —
 * NOT fabricated client case studies or invented metrics.
 */

export type SolutionConcept = {
  slug: string;
  badge: "Illustrative Solution Concept";
  code: string;
  name: string;
  domain: string;
  headline: string;
  summary: string;
  audience: string;
  services: string[];
  operationalProblem: string;
  problemPoints: string[];
  systemArchitecture: string;
  solutionPoints: string[];
  modules: { title: string; detail: string }[];
  workflowSteps: { title: string; text: string }[];
  tech: string[];
};

export const solutionConcepts: SolutionConcept[] = [
  {
    slug: "campuscore-school-operations",
    badge: "Illustrative Solution Concept",
    code: "CONCEPT 01",
    name: "CampusCore — School & Institute Management Concept",
    domain: "Education",
    headline: "Centralizing admissions, daily attendance, fee ledgers, and academic reporting.",
    summary:
      "An illustrative blueprint showing how 4RTH AXIS replaces disconnected campus registers and spreadsheets with a unified role-based administration platform.",
    audience: "Schools, colleges, and multi-branch training institutes",
    services: ["Business Management Systems", "Web Application Development", "UI/UX & Product Engineering"],
    operationalProblem:
      "Many educational institutions run admissions, attendance, fee collection, and exam compilation on separate spreadsheets and paper registers, creating administrative delays and reconciliation errors.",
    problemPoints: [
      "Duplicate student data entry across admissions, classes, and finance",
      "Manual fee voucher preparation and delayed tracking of pending installments",
      "Slow end-of-term mark-sheet compilation across multiple subjects",
    ],
    systemArchitecture:
      "A centralized web platform with dedicated role views for school administrators, faculty, finance staff, and guardians backed by a unified student relational ledger.",
    solutionPoints: [
      "Single student record linked to attendance, fee plans, and academic history",
      "Fast classroom attendance marking with instant absence summaries",
      "Automated monthly voucher generation and exam report card compilation",
    ],
    modules: [
      { title: "Student Directory & Admissions", detail: "Structured intake, class allocation, and guardian records." },
      { title: "Attendance & Alerts", detail: "Classroom roll-call screens with monthly summary exports." },
      { title: "Fee & Voucher Ledger", detail: "Automated fee plans, concessions, receipts, and overdue views." },
      { title: "Examination & Transcripts", detail: "Subject marks entry with configurable grading formulas." },
    ],
    workflowSteps: [
      { title: "Student Onboarding", text: "Admissions enters student data once; class, attendance, and fee accounts initialize automatically." },
      { title: "Daily Attendance", text: "Teachers mark class attendance in under a minute from desktop or tablet." },
      { title: "Fee Reconciliation", text: "Finance issues monthly vouchers and tracks settled vs. pending dues in real time." },
      { title: "Term Reporting", text: "Exam scores flow straight into printable report cards and academic histories." },
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
  },
  {
    slug: "stockpulse-pos-inventory",
    badge: "Illustrative Solution Concept",
    code: "CONCEPT 02",
    name: "StockPulse — Multi-Branch POS & Inventory Concept",
    domain: "Retail & E-commerce",
    headline: "Synchronizing counter sales, warehouse stock levels, and supplier purchasing.",
    summary:
      "An architectural concept illustrating how retailers and wholesalers maintain accurate live inventory across store counters, storerooms, and supplier deliveries.",
    audience: "Retail stores, wholesalers, and multi-branch product businesses",
    services: ["Business Management Systems", "Web Application Development", "Custom Software Development"],
    operationalProblem:
      "When POS billing is disconnected from warehouse stock and purchase orders, owners face frequent stockouts on bestsellers while capital sits locked in slow-moving goods.",
    problemPoints: [
      "End-of-day stock discrepancies between counter receipts and storeroom counts",
      "Manual tracking of supplier purchase orders and payable balances",
      "Lack of low-stock alerts before shelves run empty",
    ],
    systemArchitecture:
      "A unified web POS and inventory backend connecting counter checkout, branch transfers, supplier receiving, and owner margin dashboards.",
    solutionPoints: [
      "Immediate SKU stock deduction on every POS invoice or sales order",
      "Goods-received workflows matching supplier deliveries against purchase orders",
      "Branch-level low-stock thresholds and daily shift closing reports",
    ],
    modules: [
      { title: "Counter POS", detail: "Keyboard & barcode-ready checkout with receipt printing and returns." },
      { title: "Inventory Control", detail: "Live SKU quantities, categories, transfers, and adjustment logs." },
      { title: "Supplier & Purchasing", detail: "Purchase orders, receiving notes, and vendor balance tracking." },
      { title: "Sales & Shift Reports", detail: "Daily cash reconciliation, category totals, and stock alerts." },
    ],
    workflowSteps: [
      { title: "Supplier Intake", text: "Receiving staff verify incoming stock against purchase orders to increment inventory." },
      { title: "Branch Allocation", text: "Transfers move quantities cleanly between central storage and retail counters." },
      { title: "Counter Billing", text: "Cashiers scan items and complete sales while stock updates instantaneously." },
      { title: "Owner Visibility", text: "Management reviews shift totals, low-stock items, and supplier payables remotely." },
    ],
    tech: ["React", "Next.js", "TypeScript", "PostgreSQL", "Docker"],
  },
  {
    slug: "caredesk-clinic-portal",
    badge: "Illustrative Solution Concept",
    code: "CONCEPT 03",
    name: "CareDesk — Clinic Scheduling & Operations Concept",
    domain: "Healthcare",
    headline: "Organizing patient appointments, reception queues, and visit billing in one workspace.",
    summary:
      "An illustrative clinic software blueprint uniting appointment booking, reception queue management, patient visit notes, and transparent billing.",
    audience: "Outpatient clinics, specialist practices, and healthcare centers",
    services: ["Web Application Development", "UI/UX & Product Engineering", "Mobile Application Development"],
    operationalProblem:
      "Clinics relying on manual phone logs and paper appointment books struggle with double-bookings, waiting-room bottlenecks, and missed follow-up visits.",
    problemPoints: [
      "No real-time synchronization between phone bookings and front-desk walk-ins",
      "Patients forget scheduled slots when manual reminders are skipped",
      "Disconnected consultation notes and reception billing ledgers",
    ],
    systemArchitecture:
      "A clean, role-restricted clinic web application pairing a live reception queue board with specialist schedules, patient history summaries, and automated reminders.",
    solutionPoints: [
      "Real-time doctor availability and walk-in queue coordination",
      "Structured patient profiles accessible with strict role-based permissions",
      "Automated confirmation and reminder messages plus linked visit invoicing",
    ],
    modules: [
      { title: "Reception Queue Board", detail: "Live slot status, walk-in insertion, and check-in tracking." },
      { title: "Specialist Schedules", detail: "Configurable clinic hours, slot durations, and leave blocks." },
      { title: "Patient Visit History", detail: "Organized consultation records and follow-up scheduling." },
      { title: "Clinic Billing", detail: "Consultation and procedure invoicing tied to completed visits." },
    ],
    workflowSteps: [
      { title: "Appointment Booking", text: "Patients or reception book available doctor slots without overlap." },
      { title: "Automated Reminders", text: "Scheduled notifications confirm attendance ahead of clinic hours." },
      { title: "Consultation & Check-In", text: "Front desk marks arrivals so clinicians see a live waiting queue." },
      { title: "Billing & Follow-Up", text: "Reception closes the visit invoice and schedules any follow-up slot." },
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
  },
  {
    slug: "opsflow-service-dispatch",
    badge: "Illustrative Solution Concept",
    code: "CONCEPT 04",
    name: "OpsFlow — Field Service & Dispatch Concept",
    domain: "Logistics & Operations",
    headline: "Connecting central dispatchers, mobile field teams, and customer job updates.",
    summary:
      "An illustrative operations concept combining a central dispatch web board with a companion mobile app for technicians, drivers, and service crews.",
    audience: "Field service companies, logistics operators, and maintenance providers",
    services: ["Mobile Application Development", "Web Application Development", "Custom Software Development"],
    operationalProblem:
      "Operations teams assigning daily field jobs by phone and chat lose visibility once crews leave the office, leading to delayed status updates and missing job documentation.",
    problemPoints: [
      "Dispatchers spend hours calling technicians to check job progress",
      "Paper job sheets and signed receipts arrive late or get misplaced",
      "Customers call repeatedly asking when a technician or delivery will arrive",
    ],
    systemArchitecture:
      "A dispatch control web console linked via REST APIs to a cross-platform mobile field app with offline-capable job checklists and status updates.",
    solutionPoints: [
      "Drag-free structured job assignment with instant mobile push alerts",
      "On-site photo capture, checklists, and customer digital sign-off",
      "Live job completion states visible immediately to office coordinators",
    ],
    modules: [
      { title: "Dispatch Board", detail: "Assign jobs by zone, technician availability, and priority window." },
      { title: "Field Mobile App", detail: "Daily job list, site notes, checklists, and offline status sync." },
      { title: "Proof of Service", detail: "On-site photo uploads, timestamps, and customer signature capture." },
      { title: "Customer Updates", detail: "Automated status notifications and downloadable service reports." },
    ],
    workflowSteps: [
      { title: "Request Intake", text: "Coordinator logs service or delivery order with site address and SLA window." },
      { title: "Mobile Dispatch", text: "Assigned crew receives the job card directly on their mobile app." },
      { title: "Field Execution", text: "Crew marks arrival, completes checklist steps, and captures sign-off." },
      { title: "Office Closeout", text: "Completed job automatically unlocks billing and summary reporting." },
    ],
    tech: ["Flutter", "React", "Next.js", "Node.js", "PostgreSQL"],
  },
];

export const getConcept = (slug: string) => solutionConcepts.find((c) => c.slug === slug);
export const conceptDomains = ["All", ...Array.from(new Set(solutionConcepts.map((c) => c.domain)))];
export const conceptServices = [
  "All",
  ...Array.from(new Set(solutionConcepts.flatMap((c) => c.services))),
];
