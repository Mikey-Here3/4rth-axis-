import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Logo } from "@/components/shared/logo";
import { getAdminSession } from "@/lib/auth";
import { AdminLoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Admin Login — 4RTH AXIS",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default async function AdminLoginPage() {
  if (await getAdminSession()) redirect("/admin");
  return (
    <main className="bg-surface-alt min-h-[75vh] px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-md">
        <Logo />
        <section className="border-line mt-10 rounded-2xl border bg-white p-7 shadow-[var(--shadow-lift)] sm:p-10">
          <p className="eyebrow">4RTH AXIS Administration</p>
          <h1 className="text-h2 text-graphite-950 mt-3 font-bold">Welcome back.</h1>
          <p className="text-body mt-2">Sign in to manage project inquiries and email logs.</p>
          <AdminLoginForm />
        </section>
      </div>
    </main>
  );
}
