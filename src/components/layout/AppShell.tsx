"use client";

import { useEffect, type ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { FloatingDock } from "./FloatingDock";
import { ToastStack } from "@/components/ui/ToastStack";
import { NewDealModal } from "@/features/deals/NewDealModal";

const NON_TEXT_INPUT_TYPES = new Set([
  "checkbox",
  "radio",
  "button",
  "submit",
  "reset",
  "range",
  "file",
  "color",
  "hidden",
  "image",
]);

function isTextInputElement(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  if (el.isContentEditable) return true;
  if (el.tagName === "TEXTAREA") return true;
  if (el.tagName === "INPUT") {
    const type = ((el as HTMLInputElement).type || "text").toLowerCase();
    return !NON_TEXT_INPUT_TYPES.has(type);
  }
  return false;
}

export function AppShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    const mobileQuery = window.matchMedia("(max-width: 1023px)");
    let blurTimer: number | null = null;
    let settleTimers: number[] = [];

    const clearSettleTimers = () => {
      for (const id of settleTimers) {
        window.clearTimeout(id);
      }
      settleTimers = [];
    };

    const syncVisualViewport = () => {
      const vv = window.visualViewport;
      if (!vv) return;
      root.style.setProperty("--vvh", `${Math.round(vv.height)}px`);
      root.style.setProperty("--vv-top", `${Math.max(0, Math.round(vv.offsetTop))}px`);
    };

    const closeKeyboardMode = () => {
      clearSettleTimers();
      delete root.dataset.keyboardOpen;
      root.style.removeProperty("--vvh");
      root.style.removeProperty("--vv-top");
    };

    const openKeyboardMode = () => {
      if (!mobileQuery.matches) return;
      if (blurTimer !== null) {
        window.clearTimeout(blurTimer);
        blurTimer = null;
      }
      root.dataset.keyboardOpen = "true";
      syncVisualViewport();
      // iOS Chrome/Edge (WKWebView) animates keyboard & offsetTop after focusin
      clearSettleTimers();
      settleTimers = [
        window.setTimeout(syncVisualViewport, 100),
        window.setTimeout(syncVisualViewport, 280),
        window.setTimeout(syncVisualViewport, 500),
      ];
    };

    const handleFocusIn = (e: FocusEvent) => {
      if (mobileQuery.matches && isTextInputElement(e.target)) {
        openKeyboardMode();
      }
    };

    const handleFocusOut = () => {
      if (blurTimer !== null) window.clearTimeout(blurTimer);
      blurTimer = window.setTimeout(() => {
        blurTimer = null;
        if (!mobileQuery.matches || !isTextInputElement(document.activeElement)) {
          closeKeyboardMode();
        }
      }, 120);
    };

    const handleViewportUpdate = () => {
      if (root.dataset.keyboardOpen === "true" && mobileQuery.matches) {
        syncVisualViewport();
      }
    };

    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (!e.matches) {
        closeKeyboardMode();
      }
    };

    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);
    window.visualViewport?.addEventListener("resize", handleViewportUpdate);
    window.visualViewport?.addEventListener("scroll", handleViewportUpdate);
    mobileQuery.addEventListener("change", handleMediaChange);

    return () => {
      if (blurTimer !== null) window.clearTimeout(blurTimer);
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
      window.visualViewport?.removeEventListener("resize", handleViewportUpdate);
      window.visualViewport?.removeEventListener("scroll", handleViewportUpdate);
      mobileQuery.removeEventListener("change", handleMediaChange);
      closeKeyboardMode();
    };
  }, []);

  return (
    <div className="app-shell-outer p-2 pb-20 sm:p-4 sm:pb-24 lg:p-5 lg:pb-24 min-h-[100dvh]">
      <div className="app-shell max-w-[1440px] mx-auto rounded-[28px] sm:rounded-shell p-3 sm:p-4 lg:p-5 flex gap-4 lg:gap-5 min-h-[calc(100dvh-5.5rem)] sm:min-h-[calc(100dvh-7rem)] lg:min-h-[calc(100dvh-7.25rem)] relative">
        <Sidebar />
        <div className="app-shell-content flex-1 flex flex-col min-w-0">
          <TopBar />
          <main className="app-shell-main flex-1 min-w-0 px-1 sm:px-2 pb-4">
            {children}
          </main>
        </div>
      </div>

      <FloatingDock />
      <NewDealModal />
      <ToastStack />
    </div>
  );
}
