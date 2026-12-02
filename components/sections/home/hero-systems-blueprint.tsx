"use client";

import { useState } from "react";
import {
  ArrowLeftRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Database,
  GraduationCap,
  Layers,
  Lock,
  Smartphone,
  Store,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/utils";

type BlueprintId = "operations" | "retail" | "education" | "service";

type BlueprintMode = {
  id: BlueprintId;
  label: string;
  tag: string;
  icon: typeof Layers;
  title: string;
  summary: string;
  nodes: {
    title: string;
    role: string;
    details: string[];
  }[];
  dataFlows: string[];
  roles: string[];
};

const blueprintModes: BlueprintMode[] = [
  {
    id: "operations",
    label: "Business Operations",
    tag: "ERP · CRM · HR",
    icon: Building2,
    title: "Centralized Operations & Resource System",
    summary:
      "Connects staff portals, client records, task approvals, and billing into one relational core.",
    nodes: [
      {
        title: "Web Admin & Approvals",
        role: "Management Console",
        details: ["Department dashboards", "Task & leave workflows", "Audit-logged records"],
      },
      {
        title: "Core Data & Rules Engine",
        role: "Unified Backend",
        details: ["Role-based permissions", "Automated invoice rules", "Cross-module sync"],
      },
      {
        title: "Employee & Client Apps",
        role: "Connected Access",
        details: ["Live status updates", "Request intake forms", "Mobile-ready views"],
      },
    ],
    dataFlows: [
      "Client Inquiry -> CRM Pipeline -> Approved Order -> Invoice Generation",
      "Employee Attendance -> Leave Balance -> Payroll Summary Export",
    ],
    roles: ["Operations Lead", "Finance", "Department Staff", "Client Portal"],
  },
  {
    id: "retail",
    label: "Retail & Inventory",
    tag: "POS · Stock · Suppliers",
    icon: Store,
    title: "Synced POS, Inventory & Branch Control",
    summary:
      "Updates warehouse stock, counter receipts, and supplier purchase orders in real time.",
    nodes: [
      {
        title: "Counter POS Interface",
        role: "Storefront & Checkout",
        details: ["Fast barcode billing", "Discounts & returns", "Shift cash close"],
      },
      {
        title: "Central Inventory Ledger",
        role: "Stock Intelligence",
        details: ["Live SKU deduction", "Branch stock transfers", "Reorder alerts"],
      },
      {
        title: "Supplier & Owner View",
        role: "Procurement & Oversight",
        details: ["Purchase orders (PO)", "Goods-received logs", "Daily margin view"],
      },
    ],
    dataFlows: [
      "Counter Sale -> Immediate SKU Deduction -> Low-Stock Alert Trigger",
      "Purchase Order -> Goods Received -> Updated Branch Stock Count",
    ],
    roles: ["Store Cashier", "Inventory Manager", "Procurement", "Owner"],
  },
  {
    id: "education",
    label: "Education Systems",
    tag: "Admissions · Fees · Exams",
    icon: GraduationCap,
    title: "Campus, Student & Academic Administration",
    summary:
      "Replaces paper registers with unified student profiles, attendance, fee vouchers, and results.",
    nodes: [
      {
        title: "Academic & Faculty Portal",
        role: "Classroom & Exams",
        details: ["Daily attendance logs", "Marks entry validation", "Class timetables"],
      },
      {
        title: "Student & Fee Core",
        role: "Institutional Database",
        details: ["Admission histories", "Monthly voucher rules", "Installment ledgers"],
      },
      {
        title: "Guardian & Student Access",
        role: "Transparency Portal",
        details: ["Attendance alerts", "Fee payment status", "Report card downloads"],
      },
    ],
    dataFlows: [
      "Student Admission -> Class Roster -> Fee Plan & Attendance Initialization",
      "Faculty Marks Entry -> Automated Grading -> Transcript Generation",
    ],
    roles: ["Principal / Admin", "Faculty", "Accounts Office", "Parent / Student"],
  },
  {
    id: "service",
    label: "Service & Field Apps",
    tag: "Booking · Dispatch · Mobile",
    icon: CalendarCheck,
    title: "Scheduling, Customer Portal & Field Mobile App",
    summary:
      "Aligns online customer bookings, central dispatchers, and mobile service providers.",
    nodes: [
      {
        title: "Customer Booking Portal",
        role: "Self-Service Web/App",
        details: ["Live slot availability", "Automated reminders", "Service status view"],
      },
      {
        title: "Dispatch & Scheduling Core",
        role: "Coordination Hub",
        details: ["Technician assignment", "Queue prioritization", "SLA status tracking"],
      },
      {
        title: "Provider Mobile App",
        role: "Field Execution",
        details: ["Assigned job queue", "On-site checklists", "Completion sign-off"],
      },
    ],
    dataFlows: [
      "Online Booking -> Auto-Confirmation -> Assigned Provider Mobile Queue",
      "Field Completion Sign-Off -> Central Record Update -> Service Invoice",
    ],
    roles: ["Customer", "Dispatcher", "Field Technician", "Operations Manager"],
  },
];

/**
 * Interactive Connected Systems Topology in Dark Graphite (#17212B) & Electric Lime (#B7F34A).
 */
export function HeroSystemsBlueprint() {
  const [selected, setSelected] = useState<BlueprintId>("operations");
  const mode = blueprintModes.find((m) => m.id === selected) ?? blueprintModes[0];

  return (
    <div className="bg-graphite-950 overflow-hidden rounded-2xl border border-white/15 shadow-[var(--shadow-float)]">
      {/* Header bar */}
      <div className="bg-dark-950/90 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 text-white">
        <div className="flex items-center gap-2.5">
          <span className="bg-lime-400 grid size-8 place-items-center rounded-lg text-dark-950 shadow-[var(--shadow-glow-lime)]">
            <Workflow className="size-4" aria-hidden />
          </span>
          <div>
            <p className="font-display text-xs font-bold tracking-[0.08em] text-white uppercase">
              4RTH AXIS · Connected Systems Architecture
            </p>
            <p className="text-[11px] text-slate-400">
              Interactive operational blueprint — select a domain to inspect system structure
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-lime-400/30 bg-lime-400/10 px-2.5 py-1 text-[11px] font-semibold text-lime-400">
          <Lock className="size-3" aria-hidden />
          Role-Based Infrastructure
        </span>
      </div>

      {/* Domain selector tabs */}
      <div
        role="tablist"
        aria-label="System architecture domains"
        className="bg-dark-950/60 no-scrollbar flex gap-1.5 overflow-x-auto border-b border-white/10 px-4 py-2.5"
      >
        {blueprintModes.map((item) => {
          const IconCmp = item.icon;
          const active = item.id === selected;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setSelected(item.id)}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2 text-left text-xs font-semibold transition-all duration-200",
                active
                  ? "border-lime-400 bg-lime-400 text-dark-950 shadow-[var(--shadow-glow-lime)]"
                  : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:bg-white/[0.08] hover:text-white",
              )}
            >
              <IconCmp
                className={cn("size-3.5", active ? "text-dark-950" : "text-lime-400")}
                aria-hidden
              />
              <span>{item.label}</span>
              <span
                className={cn(
                  "hidden rounded px-1.5 py-0.5 text-[10px] font-medium sm:inline",
                  active ? "bg-dark-950/15 text-dark-950" : "bg-white/5 text-slate-400",
                )}
              >
                {item.tag}
              </span>
            </button>
          );
        })}
      </div>

      {/* Architecture body */}
      <div className="p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-lime-400 uppercase">{mode.tag}</p>
            <h2 className="font-display mt-1 text-lg font-bold !text-white sm:text-xl">
              {mode.title}
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-300 sm:text-right">
            {mode.summary}
          </p>
        </div>

        {/* Animated SVG Data Bus Connector (desktop visual signal line) */}
        <div className="relative mt-5 hidden md:block" aria-hidden>
          <svg viewBox="0 0 900 28" className="h-7 w-full">
            <line x1="150" y1="14" x2="750" y2="14" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
            <line
              x1="150"
              y1="14"
              x2="750"
              y2="14"
              stroke="url(#bus-grad)"
              strokeWidth="2.5"
              strokeDasharray="10 14"
              className="animate-[pulse-flow_2.8s_linear_infinite]"
            />
            <circle cx="150" cy="14" r="4.5" fill="#1F6B45" />
            <circle cx="450" cy="14" r="5.5" fill="#B7F34A" />
            <circle cx="750" cy="14" r="4.5" fill="#1F6B45" />
            <defs>
              <linearGradient id="bus-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1F6B45" />
                <stop offset="50%" stopColor="#B7F34A" />
                <stop offset="100%" stopColor="#1F6B45" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* 3 Connected Architectural Nodes */}
        <div className="mt-3 grid grid-cols-1 gap-3.5 md:mt-1 md:grid-cols-3">
          {mode.nodes.map((node, index) => {
            const NodeIcon = index === 0 ? Layers : index === 1 ? Database : Smartphone;
            const isCore = index === 1;
            return (
              <div
                key={node.title}
                className={cn(
                  "relative flex flex-col rounded-xl border p-4.5 transition-all",
                  isCore
                    ? "border-lime-400/55 bg-gradient-to-b from-lime-400/12 to-dark-950 text-white shadow-[0_0_0_1px_rgba(183,243,74,0.22)]"
                    : "border-white/10 bg-dark-950/80 text-white",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "grid size-8 place-items-center rounded-lg",
                      isCore
                        ? "bg-lime-400 text-dark-950"
                        : "border border-white/15 bg-white/5 text-lime-400",
                    )}
                  >
                    <NodeIcon className="size-4" aria-hidden />
                  </span>
                  <span
                    className={cn(
                      "text-[10px] font-bold tracking-wider uppercase",
                      isCore ? "text-lime-400" : "text-slate-400",
                    )}
                  >
                    {node.role}
                  </span>
                </div>
                <p className="font-display mt-3 text-sm font-bold text-white">{node.title}</p>
                <ul className="mt-2.5 grid gap-1.5">
                  {node.details.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2
                        className={cn(
                          "size-3.5 shrink-0",
                          isCore ? "text-lime-400" : "text-lime-400/80",
                        )}
                        aria-hidden
                      />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Operational Data Flows & Roles */}
        <div className="mt-4 grid grid-cols-1 gap-3.5 lg:grid-cols-12">
          <div className="bg-dark-950/70 rounded-xl border border-white/10 p-3.5 lg:col-span-8">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              <ArrowLeftRight className="size-3.5 text-lime-400" aria-hidden />
              Automated Operational Flows
            </p>
            <div className="grid gap-1.5">
              {mode.dataFlows.map((flow) => (
                <div
                  key={flow}
                  className="bg-graphite-800 rounded-lg border border-white/10 px-3 py-2 font-mono text-[11px] text-slate-200"
                >
                  {flow}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-dark-950/70 rounded-xl border border-white/10 p-3.5 lg:col-span-4">
            <p className="mb-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              Access Scopes
            </p>
            <div className="flex flex-wrap gap-1.5">
              {mode.roles.map((r) => (
                <span
                  key={r}
                  className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-200"
                >
                  {r}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
