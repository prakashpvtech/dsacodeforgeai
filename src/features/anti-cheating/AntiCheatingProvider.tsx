"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { SecurityMode, AntiCheatingConfig, MODE_CONFIGS, AntiCheatingLog, AntiCheatingAction } from "./types";
import { v4 as uuidv4 } from "uuid";

interface AntiCheatingContextType {
  mode: SecurityMode;
  config: AntiCheatingConfig;
  setMode: (mode: SecurityMode) => void;
  logSuspiciousActivity: (action: AntiCheatingAction, details?: string) => void;
  logs: AntiCheatingLog[];
  suspicionScore: number;
}

const AntiCheatingContext = createContext<AntiCheatingContextType | undefined>(undefined);

export const useAntiCheating = () => {
  const context = useContext(AntiCheatingContext);
  if (!context) throw new Error("useAntiCheating must be used within AntiCheatingProvider");
  return context;
};

export function AntiCheatingProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<SecurityMode>("LEARNING");
  const [logs, setLogs] = useState<AntiCheatingLog[]>([]);
  const [suspicionScore, setSuspicionScore] = useState(0);
  
  // Track last screen properties to detect multiple monitor usage
  const screenRef = useRef({ width: 0, height: 0 });

  // Load mode from local storage on mount
  useEffect(() => {
    const savedMode = localStorage.getItem("codeforge_security_mode") as SecurityMode;
    if (savedMode && MODE_CONFIGS[savedMode]) {
      setModeState(savedMode);
    }

    const savedLogs = localStorage.getItem("codeforge_anti_cheating_logs");
    if (savedLogs) {
      try {
        const parsedLogs = JSON.parse(savedLogs);
        setLogs(parsedLogs);
        const score = parsedLogs.reduce((acc: number, log: AntiCheatingLog) => acc + log.suspicionScoreDelta, 0);
        setSuspicionScore(score);
      } catch (e) {}
    }
    
    screenRef.current = { width: window.screen.width, height: window.screen.height };
  }, []);

  const setMode = useCallback((newMode: SecurityMode) => {
    setModeState(newMode);
    localStorage.setItem("codeforge_security_mode", newMode);
  }, []);

  const logSuspiciousActivity = useCallback((action: AntiCheatingAction, details?: string) => {
    if (mode === "LEARNING" || mode === "PRACTICE") return; // Reduce logging in these modes

    // Calculate penalty
    let delta = 0;
    if (action === "PASTE_ATTEMPT" || action === "COPY_ATTEMPT" || action === "CUT_ATTEMPT") delta = 10;
    if (action === "BLUR_EVENT") delta = 5;
    if (action === "FULLSCREEN_EXIT") delta = 20;
    if (action === "SUDDEN_INSERTION") delta = 30;
    if (action === "MULTIPLE_MONITORS") delta = 15;
    if (action === "DEV_TOOLS_DETECTED") delta = 50;
    if (action === "CONTEXT_MENU_ATTEMPT" || action === "DRAG_DROP_ATTEMPT") delta = 5;

    const newLog: AntiCheatingLog = {
      id: uuidv4(),
      userId: "current-user",
      action,
      timestamp: Date.now(),
      suspicionScoreDelta: delta,
      details,
    };

    setLogs((prev) => {
      const updated = [newLog, ...prev].slice(0, 500); // Keep last 500 logs
      localStorage.setItem("codeforge_anti_cheating_logs", JSON.stringify(updated));
      return updated;
    });
    
    setSuspicionScore((prev) => prev + delta);
    
    if (delta > 0 && mode === "STRICT_EXAM") {
        alert(`Anti-Cheat Warning: ${action}. Activity logged.`);
    }
  }, [mode]);

  const config = MODE_CONFIGS[mode];

  // Global Event Listeners
  useEffect(() => {
    if (!config.trackBlur && !config.blockCopyPaste && !config.blockContextMenu && !config.enforceFullscreen && !config.blockDragDrop) return;

    const handleBlur = () => {
      if (config.trackBlur) {
        logSuspiciousActivity("BLUR_EVENT", "Window lost focus");
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden && config.trackBlur) {
        logSuspiciousActivity("BLUR_EVENT", "Tab hidden");
      }
    };

    const handleCopyPaste = (e: ClipboardEvent) => {
      if (config.blockCopyPaste) {
        e.preventDefault();
        const action = e.type === "copy" ? "COPY_ATTEMPT" : e.type === "cut" ? "CUT_ATTEMPT" : "PASTE_ATTEMPT";
        logSuspiciousActivity(action, `Blocked ${e.type} event from OS clipboard`);
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (config.blockContextMenu) {
        e.preventDefault();
        logSuspiciousActivity("CONTEXT_MENU_ATTEMPT", "Right-click blocked");
      }
    };

    const handleDrop = (e: DragEvent) => {
      if (config.blockDragDrop) {
        e.preventDefault();
        logSuspiciousActivity("DRAG_DROP_ATTEMPT", "Drag and drop blocked");
      }
    };

    const handleFullscreenChange = () => {
      if (config.enforceFullscreen && !document.fullscreenElement) {
        logSuspiciousActivity("FULLSCREEN_EXIT", "User exited fullscreen mode");
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!config.blockCopyPaste) return;
      
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const cmdOrCtrl = isMac ? e.metaKey : e.ctrlKey;

      if (cmdOrCtrl && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault();
        e.stopPropagation();
        logSuspiciousActivity("COPY_ATTEMPT", "Keyboard copy shortcut blocked");
      }
      if (cmdOrCtrl && (e.key === 'v' || e.key === 'V')) {
        e.preventDefault();
        e.stopPropagation();
        logSuspiciousActivity("PASTE_ATTEMPT", "Keyboard paste shortcut blocked");
      }
      if (cmdOrCtrl && (e.key === 'x' || e.key === 'X')) {
        e.preventDefault();
        e.stopPropagation();
        logSuspiciousActivity("CUT_ATTEMPT", "Keyboard cut shortcut blocked");
      }
      if (cmdOrCtrl && e.key === 'Insert') {
        e.preventDefault();
        e.stopPropagation();
        logSuspiciousActivity("COPY_ATTEMPT", "Keyboard copy shortcut blocked");
      }
      if (e.shiftKey && e.key === 'Insert') {
        e.preventDefault();
        e.stopPropagation();
        logSuspiciousActivity("PASTE_ATTEMPT", "Keyboard paste shortcut blocked");
      }
    };

    const handleBeforeInput = (e: InputEvent) => {
      if (config.blockCopyPaste && (e.inputType === 'insertFromPaste' || e.inputType === 'insertFromDrop')) {
        e.preventDefault();
        logSuspiciousActivity("PASTE_ATTEMPT", "BeforeInput paste blocked");
      }
    };

    window.addEventListener("blur", handleBlur);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("copy", handleCopyPaste, true);
    document.addEventListener("cut", handleCopyPaste, true);
    document.addEventListener("paste", handleCopyPaste, true);
    document.addEventListener("contextmenu", handleContextMenu, true);
    document.addEventListener("drop", handleDrop, true);
    document.addEventListener("dragover", handleDrop, true);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("keydown", handleKeyDown, true);
    document.addEventListener("beforeinput", handleBeforeInput as EventListener, true);

    return () => {
      window.removeEventListener("blur", handleBlur);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("copy", handleCopyPaste, true);
      document.removeEventListener("cut", handleCopyPaste, true);
      document.removeEventListener("paste", handleCopyPaste, true);
      document.removeEventListener("contextmenu", handleContextMenu, true);
      document.removeEventListener("drop", handleDrop, true);
      document.removeEventListener("dragover", handleDrop, true);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("keydown", handleKeyDown, true);
      document.removeEventListener("beforeinput", handleBeforeInput as EventListener, true);
    };
  }, [config, logSuspiciousActivity]);

  // DevTools & Monitor Heuristic Checking
  useEffect(() => {
    if (mode !== "STRICT_EXAM") return;

    const interval = setInterval(() => {
      // DevTools heuristic: difference between inner and outer width/height
      const threshold = 160;
      const widthDiff = window.outerWidth - window.innerWidth;
      const heightDiff = window.outerHeight - window.innerHeight;
      if (widthDiff > threshold || heightDiff > threshold) {
        logSuspiciousActivity("DEV_TOOLS_DETECTED", "DevTools might be open based on window dimensions");
      }

      // Multiple monitor heuristic: screen bounds changed drastically
      if (config.detectMultipleMonitors) {
        const curWidth = window.screen.width;
        const curHeight = window.screen.height;
        if (screenRef.current.width !== 0 && (curWidth !== screenRef.current.width || curHeight !== screenRef.current.height)) {
          logSuspiciousActivity("MULTIPLE_MONITORS", "Screen dimensions changed abruptly");
          screenRef.current = { width: curWidth, height: curHeight };
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [mode, config.detectMultipleMonitors, logSuspiciousActivity]);

  return (
    <AntiCheatingContext.Provider value={{ mode, config, setMode, logSuspiciousActivity, logs, suspicionScore }}>
      {children}
    </AntiCheatingContext.Provider>
  );
}
