export type SecurityMode = "LEARNING" | "PRACTICE" | "ASSESSMENT" | "CONTEST" | "STRICT_EXAM";

export type AntiCheatingAction =
  | "PASTE_ATTEMPT"
  | "COPY_ATTEMPT"
  | "CUT_ATTEMPT"
  | "CONTEXT_MENU_ATTEMPT"
  | "DRAG_DROP_ATTEMPT"
  | "BLUR_EVENT"
  | "DEV_TOOLS_DETECTED"
  | "SUDDEN_INSERTION"
  | "FULLSCREEN_EXIT"
  | "MULTIPLE_MONITORS"
  | "SUSPICIOUS_TYPING";

export interface AntiCheatingLog {
  id: string;
  userId: string;
  action: AntiCheatingAction;
  timestamp: number;
  problemId?: string;
  suspicionScoreDelta: number;
  details?: string;
}

export interface AntiCheatingConfig {
  mode: SecurityMode;
  allowOverride: boolean; // For accessibility
  blockCopyPaste: boolean;
  blockContextMenu: boolean;
  blockDragDrop: boolean;
  trackBlur: boolean;
  enforceFullscreen: boolean;
  detectSuddenInsertion: boolean;
  blockKeyboardShortcuts: boolean;
  detectMultipleMonitors: boolean;
}

export const MODE_CONFIGS: Record<SecurityMode, AntiCheatingConfig> = {
  LEARNING: {
    mode: "LEARNING",
    allowOverride: true,
    blockCopyPaste: false,
    blockContextMenu: false,
    blockDragDrop: false,
    trackBlur: false,
    enforceFullscreen: false,
    detectSuddenInsertion: false,
    blockKeyboardShortcuts: false,
    detectMultipleMonitors: false,
  },
  PRACTICE: {
    mode: "PRACTICE",
    allowOverride: true,
    blockCopyPaste: true,
    blockContextMenu: false,
    blockDragDrop: true,
    trackBlur: false,
    enforceFullscreen: false,
    detectSuddenInsertion: false,
    blockKeyboardShortcuts: true,
    detectMultipleMonitors: false,
  },
  ASSESSMENT: {
    mode: "ASSESSMENT",
    allowOverride: true,
    blockCopyPaste: true,
    blockContextMenu: true,
    blockDragDrop: true,
    trackBlur: false,
    enforceFullscreen: false,
    detectSuddenInsertion: true,
    blockKeyboardShortcuts: true,
    detectMultipleMonitors: false,
  },
  CONTEST: {
    mode: "CONTEST",
    allowOverride: false,
    blockCopyPaste: true,
    blockContextMenu: true,
    blockDragDrop: true,
    trackBlur: true,
    enforceFullscreen: true,
    detectSuddenInsertion: true,
    blockKeyboardShortcuts: true,
    detectMultipleMonitors: false,
  },
  STRICT_EXAM: {
    mode: "STRICT_EXAM",
    allowOverride: false,
    blockCopyPaste: true,
    blockContextMenu: true,
    blockDragDrop: true,
    trackBlur: true,
    enforceFullscreen: true,
    detectSuddenInsertion: true,
    blockKeyboardShortcuts: true,
    detectMultipleMonitors: true,
  },
};
