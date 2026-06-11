"use client";

import { motion } from "framer-motion";
import { GraphData } from "../generators";
import { cn } from "@/lib/utils";

interface GraphCanvasProps {
  graph: GraphData | undefined;
  highlights: {
    activeNodes?: string[];
    activeEdges?: string[];
  };
}

export default function GraphCanvas({ graph, highlights }: GraphCanvasProps) {
  const activeNodes = highlights.activeNodes ?? [];
  const activeEdges = highlights.activeEdges ?? [];

  if (!graph || !Array.isArray(graph.edges) || !Array.isArray(graph.nodes)) {
    return (
      <div className="w-full h-64 flex items-center justify-center text-xs text-slate-500 font-medium">
        Loading Graph Visuals...
      </div>
    );
  }

  // Helper to find node coordinate
  const getNodeCoord = (id: string) => {
    const node = graph.nodes.find((n) => n.id === id);
    return node ? { x: node.x, y: node.y } : { x: 0, y: 0 };
  };

  return (
    <div className="w-full flex flex-col items-center py-4 min-h-[280px]">
      <div className="w-full max-w-xl h-64 border border-slate-900/60 bg-slate-950/60 rounded-2xl relative overflow-hidden backdrop-blur-sm">
        <svg className="w-full h-full" viewBox="0 0 500 240">
          {/* Draw Edges */}
          {graph.edges.map((edge, idx) => {
            const uCoord = getNodeCoord(edge.u);
            const vCoord = getNodeCoord(edge.v);

            // Check if this edge is active (either direction)
            const isActive =
              activeEdges.includes(`${edge.u}-${edge.v}`) ||
              activeEdges.includes(`${edge.v}-${edge.u}`);

            // Midpoint for weight text
            const midX = (uCoord.x + vCoord.x) / 2;
            const midY = (uCoord.y + vCoord.y) / 2;

            return (
              <g key={`edge-${idx}`}>
                <line
                  x1={uCoord.x}
                  y1={uCoord.y}
                  x2={vCoord.x}
                  y2={vCoord.y}
                  stroke={isActive ? "#c084fc" : "#1e293b"}
                  strokeWidth={isActive ? "3.5" : "2"}
                  strokeLinecap="round"
                  className="transition-all duration-350"
                />
                {edge.weight !== undefined && (
                  <g>
                    <rect
                      x={midX - 8}
                      y={midY - 8}
                      width="16"
                      height="16"
                      rx="4"
                      fill="#090d16"
                      stroke={isActive ? "#7c3aed" : "#1e293b"}
                      strokeWidth="1"
                    />
                    <text
                      x={midX}
                      y={midY + 3.5}
                      textAnchor="middle"
                      className="text-[8px] font-mono font-bold fill-slate-400 select-none pointer-events-none"
                    >
                      {edge.weight}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Draw Nodes */}
          {graph.nodes.map((node, idx) => {
            const isActive = activeNodes.includes(node.id);
            return (
              <g key={`node-${idx}`}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="14"
                  fill={isActive ? "#7c3aed" : "#0f172a"}
                  stroke={isActive ? "#c084fc" : "#475569"}
                  strokeWidth="2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 220, damping: 14 }}
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  className="text-[9px] font-mono font-bold fill-white select-none pointer-events-none"
                >
                  {node.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
