"use client";

import { useEffect, useState } from "react";
import { useAntiCheating } from "../AntiCheatingProvider";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, ShieldAlert } from "lucide-react";

export function AntiCheatingEnforcer() {
  const { config, logSuspiciousActivity } = useAntiCheating();
  const [warning, setWarning] = useState<string | null>(null);

  const showWarning = (msg: string) => {
    setWarning(msg);
    setTimeout(() => setWarning(null), 3000);
  };

  useEffect(() => {
    if (config.mode === "LEARNING") return;

    const handleCopy = (e: ClipboardEvent) => {
      if (config.blockCopyPaste) {
        e.preventDefault();
        logSuspiciousActivity("COPY_ATTEMPT", "User attempted to copy content.");
        showWarning("Copying is disabled in this assessment mode.");
      }
    };

    const handlePaste = (e: ClipboardEvent) => {
      if (config.blockCopyPaste) {
        e.preventDefault();
        logSuspiciousActivity("PASTE_ATTEMPT", "User attempted to paste content.");
        showWarning("Pasting is strictly prohibited in this assessment mode.");
      }
    };

    const handleCut = (e: ClipboardEvent) => {
      if (config.blockCopyPaste) {
        e.preventDefault();
        logSuspiciousActivity("CUT_ATTEMPT", "User attempted to cut content.");
        showWarning("Cutting is disabled.");
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (config.blockContextMenu) {
        e.preventDefault();
        logSuspiciousActivity("CONTEXT_MENU_ATTEMPT", "User tried to open context menu.");
        showWarning("Right-click context menu is disabled.");
      }
    };

    const handleDragDrop = (e: DragEvent) => {
      if (config.blockDragDrop) {
        e.preventDefault();
        logSuspiciousActivity("DRAG_DROP_ATTEMPT", "User attempted to drag/drop text.");
        showWarning("Drag and drop is disabled.");
      }
    };

    const handleVisibilityChange = () => {
      if (config.trackBlur && document.hidden) {
        logSuspiciousActivity("BLUR_EVENT", "User switched tabs or minimized browser.");
        // We don't necessarily show a warning here to avoid annoying them when they return,
        // but we log it aggressively.
      }
    };

    const handleWindowBlur = () => {
      if (config.trackBlur) {
        logSuspiciousActivity("BLUR_EVENT", "Window lost focus.");
      }
    };

    // Attach listeners
    document.addEventListener("copy", handleCopy);
    document.addEventListener("paste", handlePaste);
    document.addEventListener("cut", handleCut);
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("dragover", handleDragDrop);
    document.addEventListener("drop", handleDragDrop);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      document.removeEventListener("copy", handleCopy);
      document.removeEventListener("paste", handlePaste);
      document.removeEventListener("cut", handleCut);
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("dragover", handleDragDrop);
      document.removeEventListener("drop", handleDragDrop);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, [config, logSuspiciousActivity]);

  return (
    <AnimatePresence>
      {warning && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          className="fixed top-8 left-1/2 -translate-x-1/2 z-[9999] flex items-center gap-3 bg-rose-500/90 backdrop-blur-md border border-rose-400 text-white px-5 py-3 rounded-2xl shadow-2xl shadow-rose-500/20"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-100">Security Alert</h4>
            <p className="text-sm font-semibold">{warning}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
