import { ReactNode } from "react";
import { Sidebar } from "@/components/admin/Sidebar";
import { Topbar } from "@/components/admin/Topbar";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminProviders } from "./providers";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);

  // Fallback protection just in case middleware is bypassed
  if (!session || session.user.role !== "ADMIN") {
    redirect("/login");
  }

  return (
    <AdminProviders>
      <div className="flex h-screen bg-slate-50">
        <Sidebar />
        <div className="flex-1 ml-64 flex flex-col">
          <Topbar />
          <main className="p-8 overflow-y-auto h-[calc(100vh-4rem)]">
            {children}
          </main>
        </div>
      </div>
    </AdminProviders>
  );
}
