"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Priority, TaskStatus } from "@/types";

const STATUS_OPTIONS: { value: TaskStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "todo", label: "To Do" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

const PRIORITY_OPTIONS: { value: Priority | "all"; label: string; dot: string }[] = [
  { value: "all", label: "All priorities", dot: "bg-white/30" },
  { value: "urgent", label: "Urgent", dot: "bg-red-400" },
  { value: "high", label: "High", dot: "bg-amber-400" },
  { value: "medium", label: "Medium", dot: "bg-blue-400" },
  { value: "low", label: "Low", dot: "bg-slate-400" },
];

interface TaskFiltersProps {
  filterStatus: TaskStatus | "all";
  filterPriority: Priority | "all";
  onStatusChange: (s: TaskStatus | "all") => void;
  onPriorityChange: (p: Priority | "all") => void;
}

export function TaskFilters({ filterStatus, filterPriority, onStatusChange, onPriorityChange }: TaskFiltersProps) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="overflow-hidden"
    >
      <div className="glass rounded-xl p-4 space-y-3">
        <div>
          <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Status</p>
          <div className="flex flex-wrap gap-1.5">
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => onStatusChange(opt.value)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                  filterStatus === opt.value
                    ? "bg-violet-500/20 border border-violet-500/30 text-violet-300"
                    : "glass text-white/40 hover:text-white/60"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Priority</p>
          <div className="flex flex-wrap gap-1.5">
            {PRIORITY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => onPriorityChange(opt.value)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                  filterPriority === opt.value
                    ? "bg-violet-500/20 border border-violet-500/30 text-violet-300"
                    : "glass text-white/40 hover:text-white/60"
                )}
              >
                <div className={cn("w-1.5 h-1.5 rounded-full", opt.dot)} />
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
