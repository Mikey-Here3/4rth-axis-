/**
 * 4RTH AXIS — Industries We Serve.
 * Drives both the homepage Industries section and the dedicated /industries page.
 */

export type Industry = {
  id: string;
  label: string;
  icon: string;
  headline: string;
  overview: string;
  manualChallenge: string;
  digitalApproach: string;
  capabilities: string[];
  practicalExample: string;
};

export const industries: Industry[] = [
  {
    id: "education",
    label: "Education",
    icon: "graduation-cap",
    headline: "Structured administration for schools, colleges, and institutes.",
    overview:
      "Educational institutions manage hundreds or thousands of student records, attendance logs, fee schedules, and exam results every term. We build centralized systems that reduce administrative workload for staff and clarify communication for parents.",
    manualChallenge:
      "Manual admission files, physical attendance registers, handwritten fee receipts, and error-prone mark-sheet spreadsheets.",
    digitalApproach:
      "Unified student information databases paired with role-based portals for administrators, teachers, students, and guardians.",
    capabilities: [
      "Admissions & student profile management",
      "Daily attendance & absence notifications",
      "Fee voucher generation & collection ledgers",
      "Exam marks entry & automated result cards",
    ],
    practicalExample:
      "A multi-section institute replacing separate Excel fee sheets and paper attendance books with one campus dashboard where teachers log attendance in seconds and finance sees pending dues instantly.",
  },
  {
    id: "retail-ecommerce",
    label: "Retail & E-commerce",
    icon: "shopping-bag",
    headline: "Real-time inventory, fast POS counters, and connected online sales.",
    overview:
      "Retail stores, wholesalers, and online merchants lose margin whenever stock counts lag behind counter sales or warehouse dispatches. We engineer synced retail and inventory software built for speed at the counter and clarity in the back office.",
    manualChallenge:
      "Disconnected cash registers, surprise stockouts, untracked supplier balances, and separate inventory spreadsheets for online vs. physical stores.",
    digitalApproach:
      "Unified POS, inventory, supplier, and web storefront integration updating stock levels immediately upon every sale or transfer.",
    capabilities: [
      "Point of Sale (POS) & receipt billing",
      "Multi-branch stock & reorder monitoring",
      "Supplier purchase orders & payable tracking",
      "Online ordering synced with physical stock",
    ],
    practicalExample:
      "A multi-branch retailer tracking inventory transfers, barcode checkout, supplier bills, and online orders from one central control panel instead of reconciling branch spreadsheets every night.",
  },
  {
    id: "healthcare",
    label: "Healthcare",
    icon: "heart-pulse",
    headline: "Organized clinic scheduling, patient records, and service coordination.",
    overview:
      "Clinics and healthcare organizations need dependable systems that minimize front-desk friction, respect patient privacy, and keep doctors, receptionists, and billing aligned throughout the day.",
    manualChallenge:
      "Phone-and-notebook appointment booking, missed follow-ups, misplaced visit notes, and slow end-of-day billing reconciliation.",
    digitalApproach:
      "Role-restricted appointment queues, structured patient visit histories, automated appointment reminders, and clear clinic billing.",
    capabilities: [
      "Doctor schedule & appointment queue boards",
      "Structured patient visit & intake records",
      "Automated SMS/email visit reminders",
      "Clinic billing & service invoice tracking",
    ],
    practicalExample:
      "A multi-doctor clinic replacing WhatsApp booking chaos with a structured reception queue, automated patient reminders, and linked visit-billing records.",
  },
  {
    id: "professional-services",
    label: "Professional Services",
    icon: "briefcase",
    headline: "Client portals, project tracking, and automated invoicing for service firms.",
    overview:
      "Consultancies, agencies, legal practices, repair providers, and service businesses thrive on responsiveness and organized client delivery. We build tools that centralize leads, active engagements, bookings, and billing.",
    manualChallenge:
      "Client briefs buried in email threads, forgotten follow-ups, inconsistent quote tracking, and manual time-and-invoice assembly.",
    digitalApproach:
      "Tailored CRM pipelines, client self-service portals, booking workflows, and automated milestone invoicing.",
    capabilities: [
      "Lead & proposal pipeline management",
      "Client status & document portals",
      "Service booking & staff assignment",
      "Milestone & recurring invoice automation",
    ],
    practicalExample:
      "A growing service firm giving every client a clean portal to submit requests, track deliverables, and download invoices without back-and-forth email chains.",
  },
  {
    id: "logistics-operations",
    label: "Logistics & Operations",
    icon: "truck",
    headline: "Live dispatch visibility, field apps, and operational control.",
    overview:
      "Delivery, fleet, warehousing, and field-service operators cannot scale on phone calls and paper manifests. We engineer dispatch consoles and mobile companion apps that keep offices and field teams synchronized.",
    manualChallenge:
      "Manual route assignments over phone calls, no proof of delivery until drivers return, and delayed status answers for customers.",
    digitalApproach:
      "Central dispatch dashboards paired with mobile field applications capturing real-time status updates, photos, and digital sign-offs.",
    capabilities: [
      "Dispatch scheduling & route assignment",
      "Mobile driver & technician apps",
      "Digital proof-of-delivery & timestamps",
      "Warehouse intake & shipment status tracking",
    ],
    practicalExample:
      "A regional distribution team equipping drivers with a simple mobile job checklist that updates central dispatch and customer tracking statuses immediately on drop-off.",
  },
  {
    id: "smes",
    label: "Small & Medium Businesses",
    icon: "store",
    headline: "Practical digital foundations replacing spreadsheets and manual work.",
    overview:
      "Many local shops, wholesalers, and mid-sized companies know manual processes are holding them back, yet off-the-shelf software feels bloated or misaligned. We build focused, intuitive systems teams actually enjoy using.",
    manualChallenge:
      "Dependence on manual ledgers, staff memorizing rules in their heads, and hours spent compiling weekly summaries for owners.",
    digitalApproach:
      "Clean, practical web and mobile tools starting with the highest-impact operational bottleneck and expanding steadily as the business grows.",
    capabilities: [
      "Simple daily operations & sales tracking",
      "Staff attendance & task accountability",
      "Customer & invoice record organization",
      "Owner overview dashboards accessible anywhere",
    ],
    practicalExample:
      "An expanding wholesale business moving from handwritten order books to a clean web & mobile system covering orders, stock balances, customer credit, and daily cash summaries.",
  },
  {
    id: "startups-enterprises",
    label: "Startups & Enterprises",
    icon: "layers",
    headline: "Scalable custom platforms, internal tools, and integrated ecosystems.",
    overview:
      "Whether launching a new digital product from scratch or unifying multiple legacy departments inside an established organization, we bring architectural rigor, clean UI engineering, and reliable API design.",
    manualChallenge:
      "For startups, brittle prototypes that cannot scale; for enterprises, fragmented legacy tools and slow internal workflows.",
    digitalApproach:
      "Modular TypeScript, React/Next.js, mobile, and PostgreSQL architectures engineered for security, maintainability, and long-term evolution.",
    capabilities: [
      "Custom SaaS & digital product engineering",
      "Internal workflow & approval platforms",
      "Cross-system API integration layers",
      "UI/UX design systems & interactive prototyping",
    ],
    practicalExample:
      "An established organization unifying separate HR, inventory, and reporting databases behind one consistent role-based web platform with clean executive visibility.",
  },
];
