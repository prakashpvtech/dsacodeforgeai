"use client";

import Editor, { OnMount } from "@monaco-editor/react";
import { useAntiCheating } from "@/features/anti-cheating/AntiCheatingProvider";
import { useRef } from "react";

interface CodeEditorProps {
  value: string;
  onChange: (val: string | undefined) => void;
  language: "python" | "javascript" | "java" | "cpp";
}

export default function CodeEditor({ value, onChange, language }: CodeEditorProps) {
  const { mode, config, logSuspiciousActivity } = useAntiCheating();
  const editorRef = useRef<any>(null);

  const getMonacoLanguage = (lang: string) => {
    if (lang === "python") return "python";
    if (lang === "javascript") return "javascript";
    if (lang === "java") return "java";
    if (lang === "cpp") return "cpp";
    return "javascript";
  };

  const handleEditorMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;

    // Listen to keydown to block shortcuts at the editor level
    editor.onKeyDown((e: any) => {
      if (!config.blockKeyboardShortcuts && !config.blockCopyPaste) return;

      // monaco.KeyCode mapping:
      // C is 33, V is 52, X is 54, Insert is 58
      const isCopyCutPaste = (e.ctrlKey || e.metaKey) && (e.keyCode === 33 || e.keyCode === 52 || e.keyCode === 54);
      const isShiftInsert = e.shiftKey && e.keyCode === 58;
      const isCtrlInsert = (e.ctrlKey || e.metaKey) && e.keyCode === 58;

      if (isCopyCutPaste || isShiftInsert || isCtrlInsert) {
        if (config.blockCopyPaste || config.blockKeyboardShortcuts) {
          e.preventDefault();
          e.stopPropagation();
          // The global window listener will handle the logging and toast notification if it's a native clipboard event,
          // but we block it here structurally to prevent Monaco's internal clipboard handling.
        }
      }
    });

    // Listen for paste events directly in Monaco
    editor.onDidPaste(() => {
      if (config.blockCopyPaste) {
        logSuspiciousActivity("PASTE_ATTEMPT", "User bypassed window paste event and pasted into Monaco.");
      }
    });
  };

  const handleOnChange = (newVal: string | undefined) => {
    if (!newVal) {
      onChange(newVal);
      return;
    }
    
    if (config.detectSuddenInsertion) {
      const lengthDiff = newVal.length - (value?.length || 0);
      
      // If 10+ characters were added in a single event, flag as a sudden insertion (paste/drop bypass)
      if (lengthDiff > 10) {
        logSuspiciousActivity("SUDDEN_INSERTION", `Inserted ${lengthDiff} characters instantly`);
        
        // Revert paste completely in UI if in strict mode
        if (mode === "STRICT_EXAM") {
          editorRef.current?.setValue(value || "");
          return;
        }
      }
    }
    
    onChange(newVal);
  };

  return (
    <div className="w-full h-full bg-slate-950 rounded-xl overflow-hidden border border-slate-900">
      <Editor
        height="100%"
        width="100%"
        language={getMonacoLanguage(language)}
        value={value}
        onChange={handleOnChange}
        theme="vs-dark"
        onMount={handleEditorMount}
        options={{
          minimap: { enabled: false },
          fontSize: 13,
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          lineNumbers: "on",
          roundedSelection: true,
          scrollBeyondLastLine: false,
          readOnly: false,
          automaticLayout: true,
          padding: { top: 12, bottom: 12 },
          contextmenu: !config.blockContextMenu, // Disable right-click in editor based on mode
          dropIntoEditor: { enabled: !config.blockDragDrop },
          dragAndDrop: !config.blockDragDrop,
          scrollbar: {
            verticalScrollbarSize: 8,
            horizontalScrollbarSize: 8,
          },
        }}
      />
    </div>
  );
}
