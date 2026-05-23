"use client";

import React from "react";
import { motion } from "framer-motion";
import { Server, Cpu } from "lucide-react";

interface PerspectiveToggleProps {
  currentDimension: "devops" | "ai";
  onChange: (dimension: "devops" | "ai") => void;
}

export default function PerspectiveToggle({
  currentDimension,
  onChange,
}: PerspectiveToggleProps) {
  const options = [
    {
      id: "devops" as const,
      label: "Cloud Infrastructure & DevOps",
      icon: Server,
      colorClass: "text-emerald-500",
      activeBg: "bg-emerald-50 dark:bg-emerald-950/30",
      activeText: "text-emerald-700 dark:text-emerald-300",
      activeBorder: "border-emerald-500/20",
    },
    {
      id: "ai" as const,
      label: "Generative AI & MLOps",
      icon: Cpu,
      colorClass: "text-indigo-500",
      activeBg: "bg-indigo-50 dark:bg-indigo-950/30",
      activeText: "text-indigo-700 dark:text-indigo-300",
      activeBorder: "border-indigo-500/20",
    },
  ];

  return (
    <div className="sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-white/80 backdrop-blur-md transition-colors dark:border-zinc-800/80 dark:bg-zinc-950/80">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-3 w-3">
              <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                currentDimension === "devops" ? "bg-emerald-400" : "bg-indigo-400"
              }`} />
              <span className={`relative inline-flex h-3 w-3 rounded-full ${
                currentDimension === "devops" ? "bg-emerald-500" : "bg-indigo-500"
              }`} />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Select Engineering Dimension
            </span>
          </div>

          <div className="relative flex rounded-full bg-zinc-100 p-1 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50">
            {options.map((option) => {
              const Icon = option.icon;
              const isActive = currentDimension === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => onChange(option.id)}
                  className={`relative flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500/50 ${
                    isActive
                      ? option.activeText
                      : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-dimension"
                      className={`absolute inset-0 rounded-full border border-solid ${option.activeBg} ${option.activeBorder}`}
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${isActive ? option.colorClass : "text-zinc-400 dark:text-zinc-500"}`} />
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
