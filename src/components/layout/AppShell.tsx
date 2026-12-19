"use client";

import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { FloatingDock } from "./FloatingDock";
import { ToastStack } from "@/components/ui/ToastStack";
import { NewDealModal } from "@/features/deals/NewDealModal";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="p-2 sm:p-4 lg:p-6 pb-28 min-h-screen">
      <div className="app-shell max-w-[1440px] mx-auto rounded-[28px] sm:rounded-shell p-3 sm:p-4 lg:p-5 flex gap-4 lg:gap-5 min-h-[calc(100vh-3rem)] relative">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <TopBar />
          <main className="flex-1 min-w-0 px-1 sm:px-2 pb-4">{children}</main>
        </div>
      </div>

      <FloatingDock />
      <NewDealModal />
      <ToastStack />
    </div>
  );
}
