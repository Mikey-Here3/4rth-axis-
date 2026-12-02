/**
 * 4RTH AXIS — Business Solutions Catalog.
 * Organized into the five operational solution categories.
 * Every solution explains what it is, the problem it addresses, who needs it,
 * and potential capabilities that can be engineered around client requirements.
 */

export type SolutionItem = {
  id: string;
  name: string;
  whatItIs: string;
  problemAddressed: string;
  whoNeedsIt: string;
  capabilities: string[];
};

export type SolutionCategory = {
  id: string;
  title: string;
  icon: string;
  summary: string;
  items: SolutionItem[];
};

export const solutionsDisclaimer =
  "All solutions below represent custom software architectures and capabilities we design and engineer around client requirements — not rigid off-the-shelf products. The final module set, roles, and integrations depend entirely on your operational workflow.";

export const solutionCategories: SolutionCategory[] = [
  {
    id: "education",
    title: "Education Solutions",
    icon: "graduation-cap",
    summary:
      "Centralized digital administration for schools, colleges, academies, and training institutes.",
    items: [
      {
        id: "school-management",
        name: "School Management",
        whatItIs:
          "A unified institutional administration system connecting academic records, staff coordination, class schedules, and parent communication.",
        problemAddressed:
          "Eliminates scattered paper registers, disconnected spreadsheets, and delays between campus administration and parents.",
        whoNeedsIt: "K-12 schools, multi-campus networks, colleges, and training institutes.",
        capabilities: [
          "Campus & class section structuring",
          "Role-based portals for admin, faculty, and parents",
          "Timetable and academic calendar coordination",
          "Centralized notice and circular distribution",
        ],
      },
      {
        id: "student-information",
        name: "Student Information Management",
        whatItIs:
          "A structured digital repository tracking admissions, enrollments, guardian details, academic history, and documents.",
        problemAddressed:
          "Stops lost student files, duplicate manual entry during re-enrollment, and slow record lookups.",
        whoNeedsIt: "Admissions offices, registrars, schools, and coaching institutes.",
        capabilities: [
          "Admission & enrollment intake workflows",
          "Searchable student profiles & guardian records",
          "Class promotion and transfer tracking",
          "Document & ID card generation",
        ],
      },
      {
        id: "attendance-management",
        name: "Attendance Management",
        whatItIs:
          "Daily digital attendance logging across classes, sessions, and faculty with automated summary alerts.",
        problemAddressed:
          "Replaces manual roll-call registers that delay absence visibility and require hours of end-of-month tallying.",
        whoNeedsIt: "Schools, colleges, vocational institutes, and cohort programs.",
        capabilities: [
          "Fast classroom or mobile faculty check-in",
          "Absence notifications to guardians or coordinators",
          "Monthly & term attendance percentage summaries",
          "Faculty & staff attendance integration",
        ],
      },
      {
        id: "fee-management",
        name: "Fee Management",
        whatItIs:
          "Automated fee structure setup, voucher generation, installment tracking, and receipt ledger management.",
        problemAddressed:
          "Removes manual fee register errors, untracked pending dues, and reconciliation bottlenecks at term start.",
        whoNeedsIt: "Private schools, academies, training centers, and universities.",
        capabilities: [
          "Flexible tuition, transport, and lab fee plans",
          "Discount, sibling concession, and fine rules",
          "Printable vouchers and digital payment tracking",
          "Overdue balances and collection reporting",
        ],
      },
      {
        id: "examination-management",
        name: "Examination Management",
        whatItIs:
          "End-to-end assessment scheduling, marks entry, grading calculations, and report card generation.",
        problemAddressed:
          "Prevents manual calculation mistakes in mark sheets and streamlines result compilation across subjects.",
        whoNeedsIt: "Schools, colleges, exam controllers, and certification bodies.",
        capabilities: [
          "Exam schedule and seating configuration",
          "Teacher marks entry with validation rules",
          "Automated GPA, percentage, and grade rules",
          "Formatted transcript and report card exports",
        ],
      },
    ],
  },
  {
    id: "retail-inventory",
    title: "Retail & Inventory Solutions",
    icon: "store",
    summary:
      "Real-time stock control, counter sales, supplier tracking, and multi-branch retail visibility.",
    items: [
      {
        id: "inventory-management",
        name: "Inventory Management",
        whatItIs:
          "Centralized tracking of product SKUs, stock quantities, categories, warehouses, and movements.",
        problemAddressed:
          "Prevents stockouts, dead inventory, and manual stock-count discrepancies across locations.",
        whoNeedsIt: "Retail stores, wholesalers, distributors, and product businesses.",
        capabilities: [
          "SKU, variant, and barcode cataloging",
          "Multi-warehouse or branch stock transfers",
          "Low-stock alerts and reorder thresholds",
          "Stock adjustment and audit trails",
        ],
      },
      {
        id: "point-of-sale",
        name: "Point of Sale (POS)",
        whatItIs:
          "Fast checkout software built for retail counters with instant inventory deduction and shift summaries.",
        problemAddressed:
          "Eliminates slow manual billing, disconnected cash drawers, and stock counts that lag behind sales.",
        whoNeedsIt: "Local retail shops, multi-branch stores, pharmacies, and specialty outlets.",
        capabilities: [
          "Barcode-ready counter checkout interface",
          "Split payments, discounts, and returns handling",
          "Thermal receipt printing & digital invoices",
          "Cashier shift reconciliation & daily totals",
        ],
      },
      {
        id: "stock-monitoring",
        name: "Stock Monitoring",
        whatItIs:
          "Live visibility into stock velocity, batch expiry, movement history, and branch-level availability.",
        problemAddressed:
          "Eliminates blind spots around fast-moving items, shrinkage, or expiring goods.",
        whoNeedsIt: "Wholesalers, grocery/pharmacy retail, and multi-warehouse operators.",
        capabilities: [
          "Live stock valuation & movement history",
          "Batch, serial, or expiry-date alerts",
          "Branch-to-branch stock comparison views",
          "Variance & wastage tracking",
        ],
      },
      {
        id: "sales-management",
        name: "Sales Management",
        whatItIs:
          "Structured management of quotes, orders, invoices, customer credit, and sales channel totals.",
        problemAddressed:
          "Replaces scattered order books and delayed sales reconciliation across reps or store counters.",
        whoNeedsIt: "Wholesalers, B2B suppliers, retail chains, and sales teams.",
        capabilities: [
          "Order entry, invoicing, and credit limits",
          "Tax, discount, and pricing tier rules",
          "Sales rep or counter performance tracking",
          "Daily, weekly, and category revenue reports",
        ],
      },
      {
        id: "supplier-management",
        name: "Supplier Management",
        whatItIs:
          "Vendor directories, purchase orders, goods-received verification, and payable balance tracking.",
        problemAddressed:
          "Fixes untracked purchase commitments, missing delivery records, and confusion over supplier dues.",
        whoNeedsIt: "Retailers, procurement teams, distributors, and importers.",
        capabilities: [
          "Supplier profiles & price-list history",
          "Purchase order creation & approval flow",
          "Goods-received note (GRN) matching",
          "Supplier ledger & payment scheduling",
        ],
      },
    ],
  },
  {
    id: "business-operations",
    title: "Business Operations",
    icon: "building-2",
    summary:
      "Integrated ERP, CRM, HR, employee, and executive reporting systems unifying company operations.",
    items: [
      {
        id: "erp-systems",
        name: "ERP Systems",
        whatItIs:
          "Custom Enterprise Resource Planning software uniting finance, inventory, purchasing, HR, and operations.",
        problemAddressed:
          "Eliminates departmental silos where separate tools force staff to re-enter the same data repeatedly.",
        whoNeedsIt: "Growing SMEs, multi-department companies, and established enterprises.",
        capabilities: [
          "Unified modular data across departments",
          "Approval workflows & role permissions",
          "Procurement, inventory, and billing sync",
          "Multi-branch consolidation & audit logs",
        ],
      },
      {
        id: "crm-systems",
        name: "CRM Systems",
        whatItIs:
          "Customer Relationship Management software tailored around your sales pipeline, follow-ups, and account history.",
        problemAddressed:
          "Prevents missed leads, forgotten follow-ups, and lost customer context when staff change.",
        whoNeedsIt: "Sales-driven B2B firms, service agencies, and growing companies.",
        capabilities: [
          "Lead capture & custom pipeline stages",
          "Interaction logs, reminders, and task ownership",
          "Proposal & quotation history per account",
          "Pipeline conversion & source reporting",
        ],
      },
      {
        id: "hr-management",
        name: "HR Management",
        whatItIs:
          "Centralized human resources software covering onboarding, contracts, attendance, leave, and payroll prep.",
        problemAddressed:
          "Replaces scattered HR folders, manual leave approvals, and spreadsheet payroll calculations.",
        whoNeedsIt: "Organizations with growing teams, multi-shift staff, or distributed offices.",
        capabilities: [
          "Employee records & document tracking",
          "Leave policies & multi-step approvals",
          "Attendance & shift rule calculation",
          "Payroll summary exports & payslip records",
        ],
      },
      {
        id: "employee-management",
        name: "Employee Management",
        whatItIs:
          "Daily operational portals for assigning tasks, tracking shifts, managing requests, and reviewing output.",
        problemAddressed:
          "Eliminates unclear task ownership and informal verbal status updates across teams.",
        whoNeedsIt: "Operations managers, field teams, retail chains, and service organizations.",
        capabilities: [
          "Role & department assignment",
          "Daily task checklists & status tracking",
          "Shift scheduling & time logs",
          "Internal announcements & request desk",
        ],
      },
      {
        id: "reporting-dashboards",
        name: "Reporting Dashboards",
        whatItIs:
          "Role-specific executive and operational dashboards aggregating live data from across your systems.",
        problemAddressed:
          "Eliminates waiting days for manual Excel reports before leadership can make decisions.",
        whoNeedsIt: "Founders, operations leads, finance managers, and branch directors.",
        capabilities: [
          "Live operational KPIs & exception alerts",
          "Department, branch, and date-range filtering",
          "Scheduled summary exports (PDF / CSV)",
          "Drill-down views from summary to transaction",
        ],
      },
    ],
  },
  {
    id: "service-management",
    title: "Service Management",
    icon: "calendar-check",
    summary:
      "Digital booking, appointment coordination, customer self-service portals, and provider apps.",
    items: [
      {
        id: "booking-systems",
        name: "Booking Systems",
        whatItIs:
          "Online reservation platforms managing real-time availability, packages, payments, and confirmations.",
        problemAddressed:
          "Eliminates double-bookings, manual phone scheduling, and lost after-hours inquiries.",
        whoNeedsIt: "Service businesses, venues, consultants, fitness centers, and clinics.",
        capabilities: [
          "Real-time slot & resource availability",
          "Multi-location or staff calendar matching",
          "Automated email/SMS/WhatsApp reminders",
          "Deposit collection & rescheduling rules",
        ],
      },
      {
        id: "appointment-management",
        name: "Appointment Management",
        whatItIs:
          "Structured front-desk and staff scheduling for managing queues, check-ins, and follow-up visits.",
        problemAddressed:
          "Reduces waiting-room congestion, missed appointments, and chaotic paper appointment books.",
        whoNeedsIt: "Clinics, healthcare practices, salons, repair centers, and advisory firms.",
        capabilities: [
          "Front-desk queue & calendar board",
          "Patient or client visit history attached to slots",
          "Automated reminder sequences reducing no-shows",
          "Follow-up visit scheduling",
        ],
      },
      {
        id: "customer-portals",
        name: "Customer Portals",
        whatItIs:
          "Secure login portals where clients track active requests, download invoices, and communicate with your team.",
        problemAddressed:
          "Reduces repetitive status-check phone calls and emails while raising service professionalism.",
        whoNeedsIt: "B2B service providers, clinics, agencies, maintenance companies, and institutes.",
        capabilities: [
          "Live order, ticket, or case progress views",
          "Document sharing & invoice history",
          "Structured service request intake",
          "Notification preferences & profile management",
        ],
      },
      {
        id: "service-provider-apps",
        name: "Service Provider Applications",
        whatItIs:
          "Dedicated web or mobile apps enabling field technicians or specialists to manage assigned jobs.",
        problemAddressed:
          "Solves disconnected communication between dispatchers and technicians in the field.",
        whoNeedsIt: "Home services, maintenance contractors, field medical teams, and installers.",
        capabilities: [
          "Job queue, site details, and schedule views",
          "On-site checklists, photos, and digital sign-off",
          "Time and materials logging per job",
          "Instant status sync back to central dispatch",
        ],
      },
    ],
  },
  {
    id: "custom-solutions",
    title: "Custom Solutions",
    icon: "workflow",
    summary:
      "Tailored automation, industry-specific software, and integrated management ecosystems.",
    items: [
      {
        id: "workflow-automation",
        name: "Workflow Automation",
        whatItIs:
          "Automated triggers, routing, approvals, notifications, and data synchronization between operational steps.",
        problemAddressed:
          "Removes repetitive copy-pasting, forgotten approvals, and slow manual handoffs between staff.",
        whoNeedsIt: "Any business wasting staff hours on repetitive administrative tasks.",
        capabilities: [
          "Rule-based task & approval routing",
          "Automated invoice, PDF, and alert generation",
          "Cross-system webhook & API synchronization",
          "Exception alerts when steps stall",
        ],
      },
      {
        id: "custom-software",
        name: "Custom Software",
        whatItIs:
          "Bespoke web, desktop-ready, and mobile software built specifically around proprietary business logic.",
        problemAddressed:
          "Solves unique operational workflows where commercial software either does not exist or forces costly compromises.",
        whoNeedsIt: "Startups launching new platforms and established companies replacing legacy tools.",
        capabilities: [
          "Tailored domain data models & rules",
          "Custom calculation & pricing engines",
          "High-reliability API & database engineering",
          "Scalable architecture owned by your business",
        ],
      },
      {
        id: "industry-specific-apps",
        name: "Industry-Specific Applications",
        whatItIs:
          "Vertical software solutions aligned to regulatory, terminology, and workflow demands of a sector.",
        problemAddressed:
          "Eliminates generic labels and missing compliance fields common in one-size-fits-all apps.",
        whoNeedsIt: "Healthcare clinics, logistics operators, real-estate managers, and specialized trades.",
        capabilities: [
          "Sector-accurate terminology and forms",
          "Audit trails and compliance-aware access",
          "Specialized scheduling, dispatch, or billing logic",
          "Integration with sector hardware or APIs",
        ],
      },
      {
        id: "integrated-management",
        name: "Integrated Management Platforms",
        whatItIs:
          "Unified digital ecosystems connecting web portals, mobile apps, POS, CRM, and reporting under one roof.",
        problemAddressed:
          "Bridges fragmented software islands so executives and staff operate from one coherent source of truth.",
        whoNeedsIt: "Multi-unit businesses, growing organizations, and enterprises scaling operations.",
        capabilities: [
          "Single sign-on and unified user directory",
          "Shared data layer across web and mobile apps",
          "Automated synchronization with external accounting/APIs",
          "Executive overview across every business unit",
        ],
      },
    ],
  },
];

/** Highlighted practical solution cards featured on the homepage Business Solutions section. */
export const homeFeaturedSolutions = [
  {
    name: "School Management System",
    category: "Education",
    href: "/solutions#education",
    problem:
      "Replaces paper registers and fragmented fee spreadsheets with unified admissions, attendance, fee vouchers, and exam records.",
    icon: "graduation-cap",
  },
  {
    name: "Inventory Management System",
    category: "Retail & Warehouse",
    href: "/solutions#retail-inventory",
    problem:
      "Prevents stockouts, dead inventory, and branch discrepancies through real-time SKU tracking and reorder thresholds.",
    icon: "package",
  },
  {
    name: "POS & Retail Management",
    category: "Retail Operations",
    href: "/solutions#retail-inventory",
    problem:
      "Connects fast counter checkout, receipts, and shift reconciliation directly to live inventory and sales totals.",
    icon: "store",
  },
  {
    name: "Business Management System",
    category: "Core Operations",
    href: "/solutions#business-operations",
    problem:
      "Centralizes daily orders, tasks, client records, invoicing, and team approvals inside one role-based workspace.",
    icon: "layout-dashboard",
  },
  {
    name: "HR Management System",
    category: "People & Payroll",
    href: "/solutions#business-operations",
    problem:
      "Organizes employee records, daily attendance, leave approvals, and payroll preparation without manual calculation errors.",
    icon: "users",
  },
  {
    name: "Booking & Appointment System",
    category: "Service Businesses",
    href: "/solutions#service-management",
    problem:
      "Eliminates double-bookings and missed appointments through real-time availability, confirmations, and reminders.",
    icon: "calendar-check",
  },
  {
    name: "CRM & Customer Management",
    category: "Client Pipeline",
    href: "/solutions#business-operations",
    problem:
      "Stops leads and follow-ups from slipping through chat threads by tracking every inquiry, quote, and account history.",
    icon: "handshake",
  },
  {
    name: "Custom ERP Solutions",
    category: "Enterprise & Multi-Unit",
    href: "/solutions#business-operations",
    problem:
      "Unifies finance, procurement, stock, HR, and operational reporting across departments in one scalable system.",
    icon: "layers",
  },
];
