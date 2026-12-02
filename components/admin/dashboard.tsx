"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Inbox,
  LogOut,
  Mail,
  MessageSquareText,
  Search,
  Send,
  Trash2,
  X,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import type { Enquiry } from "@/lib/db";
import { logoutAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const statusClass: Record<string, string> = {
  new: "bg-lime-50 text-forest-700 border-forest-700/25",
  read: "bg-forest-50 text-forest-800 border-forest-700/20",
  replied: "bg-emerald-50 text-emerald-700 border-emerald-200",
  archived: "bg-slate-100 text-slate-600 border-slate-200",
};

export function AdminDashboard({
  initialEnquiries,
  email,
}: {
  initialEnquiries: Enquiry[];
  email: string;
}) {
  const [tab, setTab] = useState<"overview" | "enquiries" | "settings">("overview");
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [query, setQuery] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  const [replyTarget, setReplyTarget] = useState<{
    recipientEmail: string;
    recipientName: string;
    defaultSubject: string;
    relatedId: string;
  } | null>(null);

  const stats = useMemo(() => {
    return {
      totalEnquiries: enquiries.length,
      newEnquiries: enquiries.filter((e) => e.status === "new").length,
      repliedEnquiries: enquiries.filter((e) => e.status === "replied").length,
    };
  }, [enquiries]);

  async function updateEnquiry(id: string, status: Enquiry["status"], adminNotes?: string) {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, adminNotes }),
    });
    if (!res.ok) {
      toast.error("Could not update inquiry");
      return;
    }
    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status, adminNotes: adminNotes ?? e.adminNotes } : e)),
    );
    setSelectedEnquiry((prev) =>
      prev?.id === id ? { ...prev, status, adminNotes: adminNotes ?? prev.adminNotes } : prev,
    );
    toast.success("Inquiry updated");
  }

  async function removeEnquiry(id: string) {
    if (!confirm("Delete this project inquiry permanently?")) return;
    const res = await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Could not delete inquiry");
      return;
    }
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
    setSelectedEnquiry(null);
    toast.success("Inquiry deleted");
  }

  const filtered = useMemo(
    () =>
      enquiries.filter((e) =>
        `${e.name} ${e.email} ${e.company ?? ""} ${e.serviceProjectType ?? ""} ${e.message}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [enquiries, query],
  );

  const nav = [
    ["overview", "Overview"],
    ["enquiries", "Project Inquiries"],
    ["settings", "Settings"],
  ] as const;

  return (
    <div className="bg-surface-alt min-h-screen">
      <div className="mx-auto flex max-w-[1440px]">
        {/* Sidebar */}
        <aside className="bg-dark-950 sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between p-6 text-white lg:flex">
          <div>
            <p className="font-display text-xl font-extrabold tracking-wider text-white">
              4RTH <span className="text-lime-400">AXIS</span>
            </p>
            <p className="mt-1 text-xs text-white/55">Project Inquiry Console</p>

            <nav className="mt-10 grid gap-1.5">
              {nav.map(([key, label]) => {
                const badge = key === "enquiries" ? stats.newEnquiries : 0;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setTab(key);
                      setQuery("");
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                      tab === key
                        ? "bg-lime-400 font-semibold text-dark-950 shadow-sm"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span>{label}</span>
                    {badge > 0 && (
                      <span className="rounded-full bg-forest-700 px-2 py-0.5 text-xs font-bold text-white">
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="border-t border-white/10 pt-4">
            <p className="mb-3 truncate text-xs text-white/50">{email}</p>
            <form action={logoutAction}>
              <button className="flex w-full items-center gap-2 text-sm text-white/65 transition-colors hover:text-white">
                <LogOut className="size-4" /> Sign out
              </button>
            </form>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-4 sm:p-8">
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="eyebrow">4RTH AXIS Portal</p>
              <h1 className="text-graphite-950 mt-2 text-3xl font-bold capitalize">
                {tab === "enquiries" ? "Project Inquiries" : tab}
              </h1>
            </div>
            <span className="text-muted-ink hidden text-sm sm:block">{email}</span>
          </header>

          {/* Mobile navigation pills */}
          <div className="mb-5 flex gap-1 overflow-auto rounded-xl bg-white p-1.5 shadow-sm lg:hidden">
            {nav.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  tab === key
                    ? "bg-lime-400 font-semibold text-dark-950"
                    : "text-body hover:bg-surface-alt"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === "overview" && (
            <div className="grid gap-6">
              <div className="grid gap-4 sm:grid-cols-3">
                {(
                  [
                    ["New Inquiries", stats.newEnquiries, Inbox, "text-forest-700"],
                    ["Replied", stats.repliedEnquiries, CheckCircle2, "text-emerald-600"],
                    ["Total Inquiries", stats.totalEnquiries, MessageSquareText, "text-graphite-950"],
                  ] as [string, number, LucideIcon, string][]
                ).map(([label, value, IconCmp, colorClass]) => (
                  <div key={label} className="border-line rounded-2xl border bg-white p-5 shadow-sm">
                    <IconCmp className={`size-5 ${colorClass}`} />
                    <p className="text-graphite-950 mt-4 text-3xl font-bold">{value}</p>
                    <p className="text-muted-ink mt-1 text-sm">{label}</p>
                  </div>
                ))}
              </div>

              <div className="border-line rounded-2xl border bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="text-graphite-950 text-lg font-bold">Recent Project Inquiries</h2>
                  <Button variant="outline" size="sm" onClick={() => setTab("enquiries")}>
                    View all
                  </Button>
                </div>
                <div className="mt-4 divide-y divide-line">
                  {enquiries.slice(0, 6).map((e) => (
                    <button
                      key={e.id}
                      type="button"
                      onClick={() => {
                        setTab("enquiries");
                        setSelectedEnquiry(e);
                      }}
                      className="flex w-full items-center justify-between gap-4 py-3 text-left hover:bg-surface-alt/60 px-2 rounded-lg"
                    >
                      <div className="min-w-0">
                        <p className="text-graphite-950 truncate text-sm font-semibold">
                          {e.name} {e.company ? `· ${e.company}` : ""}
                        </p>
                        <p className="text-muted-ink truncate text-xs">
                          {e.serviceProjectType || e.message}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${
                          statusClass[e.status] || statusClass.new
                        }`}
                      >
                        {e.status}
                      </span>
                    </button>
                  ))}
                  {enquiries.length === 0 && (
                    <p className="text-muted-ink py-6 text-sm">
                      No project inquiries stored yet.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === "enquiries" && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="border-line rounded-2xl border bg-white p-5 shadow-sm lg:col-span-6">
                <div className="relative mb-4">
                  <Search className="text-muted-ink absolute top-3.5 left-3.5 size-4" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search inquiries by name, company, or solution..."
                    className="pl-10"
                  />
                </div>
                <div className="divide-line divide-y">
                  {filtered.map((e) => (
                    <button
                      key={e.id}
                      type="button"
                      onClick={() => setSelectedEnquiry(e)}
                      className={`flex w-full items-start justify-between gap-3 rounded-xl px-3 py-3.5 text-left transition-colors ${
                        selectedEnquiry?.id === e.id ? "bg-lime-50" : "hover:bg-surface-alt"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-graphite-950 truncate text-sm font-bold">{e.name}</p>
                        <p className="text-muted-ink truncate text-xs">{e.email}</p>
                        <p className="text-body mt-1 line-clamp-1 text-xs">
                          {e.serviceProjectType || e.message}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize ${
                          statusClass[e.status] || statusClass.new
                        }`}
                      >
                        {e.status}
                      </span>
                    </button>
                  ))}
                  {filtered.length === 0 && (
                    <p className="text-muted-ink py-8 text-center text-sm">
                      No matching project inquiries found.
                    </p>
                  )}
                </div>
              </div>

              <div className="border-line rounded-2xl border bg-white p-6 shadow-sm lg:col-span-6">
                {selectedEnquiry ? (
                  <div>
                    <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                      <div>
                        <h2 className="text-graphite-950 text-xl font-bold">
                          {selectedEnquiry.name}
                        </h2>
                        <p className="text-muted-ink text-sm">{selectedEnquiry.email}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeEnquiry(selectedEnquiry.id)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>

                    <dl className="mt-5 grid gap-3 text-sm">
                      {selectedEnquiry.company && (
                        <div>
                          <dt className="text-muted-ink text-xs uppercase font-semibold">Company</dt>
                          <dd className="text-graphite-950 font-medium">{selectedEnquiry.company}</dd>
                        </div>
                      )}
                      {selectedEnquiry.phone && (
                        <div>
                          <dt className="text-muted-ink text-xs uppercase font-semibold">
                            Phone / Contact
                          </dt>
                          <dd className="text-graphite-950 font-medium">{selectedEnquiry.phone}</dd>
                        </div>
                      )}
                      {selectedEnquiry.serviceProjectType && (
                        <div>
                          <dt className="text-muted-ink text-xs uppercase font-semibold">
                            Scope / Solution
                          </dt>
                          <dd className="text-graphite-950 font-medium">
                            {selectedEnquiry.serviceProjectType}
                          </dd>
                        </div>
                      )}
                      <div>
                        <dt className="text-muted-ink text-xs uppercase font-semibold">
                          Description
                        </dt>
                        <dd className="bg-surface-alt text-body mt-1 whitespace-pre-wrap rounded-xl p-3.5 text-sm">
                          {selectedEnquiry.message}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {(["new", "read", "replied", "archived"] as const).map((s) => (
                        <Button
                          key={s}
                          size="sm"
                          variant={selectedEnquiry.status === s ? "default" : "outline"}
                          onClick={() => updateEnquiry(selectedEnquiry.id, s)}
                          className="capitalize"
                        >
                          {s}
                        </Button>
                      ))}
                    </div>

                    <div className="mt-6 border-t border-line pt-5">
                      <Button
                        variant="accent"
                        onClick={() =>
                          setReplyTarget({
                            recipientEmail: selectedEnquiry.email,
                            recipientName: selectedEnquiry.name,
                            defaultSubject: `Re: ${
                              selectedEnquiry.serviceProjectType || "Your inquiry with 4RTH AXIS"
                            }`,
                            relatedId: selectedEnquiry.id,
                          })
                        }
                      >
                        <Mail className="size-4" /> Send Email Reply
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-ink py-16 text-center text-sm">
                    Select a project inquiry from the list to review details or reply.
                  </p>
                )}
              </div>
            </div>
          )}

          {tab === "settings" && (
            <section className="border-line max-w-2xl rounded-2xl border bg-white p-7 shadow-sm">
              <h2 className="text-graphite-950 text-xl font-bold">System &amp; Administrator</h2>
              <dl className="mt-6 grid gap-5 text-sm">
                <div>
                  <dt className="text-muted-ink">Signed in administrator</dt>
                  <dd className="text-ink mt-1 font-semibold">{email}</dd>
                </div>
                <div>
                  <dt className="text-muted-ink">Configured Sender Address</dt>
                  <dd className="text-body mt-1">
                    {process.env.NEXT_PUBLIC_EMAIL_FROM ||
                      "Configure EMAIL_FROM in environment variables"}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-ink">Session Security</dt>
                  <dd className="text-body mt-1">
                    HTTP-only HMAC-SHA256 cookies with scrypt password verification.
                  </dd>
                </div>
              </dl>
              <form action={logoutAction} className="mt-8">
                <Button variant="outline">
                  <LogOut className="size-4" /> End current session
                </Button>
              </form>
            </section>
          )}
        </main>
      </div>

      {replyTarget && (
        <ReplyModal
          target={replyTarget}
          onClose={() => setReplyTarget(null)}
          onSent={() => {
            setEnquiries((prev) =>
              prev.map((e) => (e.id === replyTarget.relatedId ? { ...e, status: "replied" } : e)),
            );
            setSelectedEnquiry((prev) =>
              prev?.id === replyTarget.relatedId ? { ...prev, status: "replied" } : prev,
            );
            setReplyTarget(null);
          }}
        />
      )}
    </div>
  );
}

function ReplyModal({
  target,
  onClose,
  onSent,
}: {
  target: {
    recipientEmail: string;
    recipientName: string;
    defaultSubject: string;
    relatedId: string;
  };
  onClose: () => void;
  onSent: () => void;
}) {
  const [subject, setSubject] = useState(target.defaultSubject);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("/api/admin/reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientEmail: target.recipientEmail,
          recipientName: target.recipientName,
          subject,
          message,
          relatedType: "enquiry",
          relatedId: target.relatedId,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Failed to dispatch reply");
      toast.success("Email reply dispatched");
      onSent();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to send email");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-dark-950/50 p-4">
      <div className="border-line w-full max-w-lg rounded-2xl border bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <h3 className="text-graphite-950 text-lg font-bold">Reply to {target.recipientName}</h3>
          <button type="button" onClick={onClose} aria-label="Close modal">
            <X className="size-5 text-muted-ink hover:text-graphite-950" />
          </button>
        </div>
        <form onSubmit={submit} className="mt-5 grid gap-4">
          <div>
            <label className="text-ink text-xs font-semibold">Subject</label>
            <Input value={subject} onChange={(e) => setSubject(e.target.value)} required className="mt-1" />
          </div>
          <div>
            <label className="text-ink text-xs font-semibold">Message</label>
            <Textarea
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              placeholder="Write your reply..."
              className="mt-1"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="accent" disabled={sending}>
              <Send className="size-4" />
              {sending ? "Sending..." : "Send Reply"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
