import type { Metadata } from "next";
import Link from "next/link";
import { AdminLogin } from "@/components/AdminLogin";

export const metadata: Metadata = {
  title: "Admin login",
};

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">Staff</p>
      <h1 className="mt-2 font-display text-5xl">Admin login</h1>
      <p className="mt-2 text-sm leading-6 text-muted">
        Add, edit, and delete menu items, and read table requests.
      </p>
      <div className="mt-6 rounded-3xl border border-white/10 bg-card p-5">
        <AdminLogin />
      </div>
      <Link href="/" className="mt-6 inline-block text-sm text-muted">
        Back to the restaurant
      </Link>
    </div>
  );
}
