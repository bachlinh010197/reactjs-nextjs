"use client";

import dynamic from "next/dynamic";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

const AdminSidebar = dynamic(
  () =>
    import("@/components/layout/admin-sidebar").then((m) => m.AdminSidebar),
  { ssr: false }
);

const AdminHeader = dynamic(
  () =>
    import("@/components/layout/admin-header").then((m) => m.AdminHeader),
  { ssr: false }
);

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset>
        <AdminHeader />
        <main className="flex-1 p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
