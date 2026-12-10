import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Kitchen desk",
};

export default function AdminDashboardPage() {
  return <AdminDashboard />;
}
