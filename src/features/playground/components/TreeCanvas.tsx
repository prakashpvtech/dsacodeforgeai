"use client";

import { motion } from "framer-motion";
import { TreeNode } from "../generators";
import { cn } from "@/lib/utils";

interface TreeCanvasProps {
  rootNode: TreeNode | undefined;
  highlights: {
    activeNodes?: string[];
  };
}

interface NodePosition {
  node: TreeNode;
  x: number;
  y: number;
  px?: number;
  py?: number;
}

export default function TreeCanvas({ rootNode, highlights }: TreeCanvasProps) {
  if (!rootNode || Array.isArray(rootNode) || typeof rootNode !== "object") {
    return (
      <div className="w-full flex flex-col items-center py-4 min-h-[280px]">
        <div className="w-full max-w-xl h-64 border border-slate-900/60 bg-slate-950/60 rounded-2xl flex items-center justify-center text-xs text-slate-500 font-medium">
          Loading Tree Structures...
        </div>
      </div>
    );
  }

  const activeNodes = highlights.activeNodes ?? [];

  // Compute positions of tree nodes recursively
  const positions: NodePosition[] = [];
  const initialX = 250;
  const initialY = 40;
  const verticalSpacing = 50;
  const initialHorizontalSpacing = 100;

  function traverse(
    node: TreeNode | undefined,
    x: number,
    y: number,
    level: number,
    px?: number,
    py?: number
  ) {
    if (!node) return;

    positions.push({ node, x, y, px, py });

    const dx = initialHorizontalSpacing / Math.pow(1.6, level);
    const dy = verticalSpacing;

    if (node.left) {
      traverse(node.left, x - dx, y + dy, level + 1, x, y);
    }
    if (node.right) {
      traverse(node.right, x + dx, y + dy, level + 1, x, y);
    }
  }

  // Pre-calculate positions
  traverse(rootNode, initialX, initialY, 0);

  // For Trie nodes (which can be custom general trees), we fall back or render them similarly.
  // The generator uses node.children for Trie. Let's handle general children trees if they exist:
  const generalPositions: NodePosition[] = [];
  function traverseGeneral(
    node: any,
    x: number,
    y: number,
    level: number,
    px?: number,
    py?: number
  ) {
    if (!node) return;

    generalPositions.push({ node, x, y, px, py });

    if (node.children && node.children.length > 0) {
      const childrenCount = node.children.length;
      const spacing = 80 / (level + 1);
      const startX = x - ((childrenCount - 1) * spacing) / 2;

      node.children.forEach((child: any, idx: number) => {
        traverseGeneral(child, startX + idx * spacing, y + 55, level + 1, x, y);
      });
    }
  }

  // If Trie node structure is detected (contains 'children' property)
  const isGeneralTree = rootNode && ("children" in rootNode);
  if (isGeneralTree) {
    traverseGeneral(rootNode, initialX, initialY, 0);
  }

  const renderPositions = isGeneralTree ? generalPositions : positions;

  return (
    <div className="w-full flex flex-col items-center py-4 min-h-[280px]">
      <div className="w-full max-w-xl h-64 border border-slate-900/60 bg-slate-950/60 rounded-2xl relative overflow-hidden backdrop-blur-sm">
        {rootNode ? (
          <svg className="w-full h-full" viewBox="0 0 500 240">
            {/* Draw edge connection lines */}
            {renderPositions.map((pos, idx) => {
              if (pos.px === undefined || pos.py === undefined) return null;
              return (
                <line
                  key={`line-${idx}`}
                  x1={pos.px}
                  y1={pos.py}
                  x2={pos.x}
                  y2={pos.y}
                  stroke="#334155"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              );
            })}

            {/* Draw nodes circles */}
            {renderPositions.map((pos, idx) => {
              const isActive = activeNodes.includes(pos.node.id);
              return (
                <g key={`node-${idx}`}>
                  <motion.circle
                    cx={pos.x}
                    cy={pos.y}
                    r="14"
                    fill={isActive ? "#7c3aed" : "#0f172a"}
                    stroke={isActive ? "#c084fc" : "#475569"}
                    strokeWidth="2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 4}
                    textAnchor="middle"
                    className="text-[9px] font-mono font-bold fill-white select-none pointer-events-none"
                  >
                    {pos.node.value}
                  </text>
                </g>
              );
            })}
          </svg>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-slate-655 font-medium">
            No Tree Structure
          </div>
        )}
      </div>
    </div>
  );
}
