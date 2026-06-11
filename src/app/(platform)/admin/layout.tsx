"use client";

import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-[calc(100vh-64px)] w-full bg-slate-950 overflow-hidden">
      {/* 64px is the height of the top Platform header. We render inside the PlatformLayout's main content area. */}
      
      <AdminSidebar />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto bg-slate-950/40 relative">
        {/* We can place a global Admin search header here if needed later */}
        <div className="flex-1 p-6 lg:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
