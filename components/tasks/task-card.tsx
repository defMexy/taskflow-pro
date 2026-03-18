"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  CheckCircle2, Circle, MoreHorizontal, Calendar, Flag,
  Trash2, Edit3, GripVertical, Tag, ChevronDown, Sparkles,
  AlertCircle, Clock
} from "lucide-react";
import { cn, formatDate, priorityConfig, statusConfig, isOverdue } from "@/lib/utils";
import type { Task } from "@/types";

interface TaskCardProps {
  task: Task;
  sortable?: boolean;
  compact?: boolean;
  onToggleComplete?: (id: string) => void;
  onDelete?: (id: string) => void;
  onEdit?: (task: Task) => void;
}

export function TaskCard({ task, sortable, compact, onToggleComplete, onDelete, onEdit }: TaskCardProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const priority = priorityConfig[task.priority];
  const overdue = isOverdue(task.due_date) && task.status !== "completed";

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, disabled: !sortable });

  const style = sortable
    ? {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
      }
    : {};

  return (
    <motion.div
      ref={sortable ? setNodeRef : undefined}
      style={style}
      layout
      whileHover={{ y: compact ? 0 : -1 }}
      className={cn(
        "group relative glass rounded-xl border border-white/8 transition-all duration-200",
        "hover:border-white/15 hover:bg-white/[0.04]",
        isDragging && "shadow-2xl shadow-violet-500/20 rotate-1",
        task.status === "completed" && "opacity-60",
        compact ? "p-3" : "p-4"
      )}
    >
      <div className="flex items-start gap-3">
        {/* Drag handle */}
        {sortable && (
          <button
            {...attributes}
            {...listeners}
            className="mt-0.5 p-0.5 text-white/15 hover:text-white/40 cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-all flex-shrink-0"
          >
            <GripVertical className="w-4 h-4" />
          </button>
        )}

        {/* Checkbox */}
        <button
          onClick={() => onToggleComplete?.(task.id)}
          className="mt-0.5 flex-shrink-0 transition-all duration-200 focus:outline-none"
        >
          <AnimatePresence mode="wait">
            {task.status === "completed" ? (
              <motion.div
                key="checked"
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              </motion.div>
            ) : (
              <motion.div
                key="unchecked"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="relative"
              >
                <Circle className="w-5 h-5 text-white/20 group-hover:text-white/40 transition-colors" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2">
            <p className={cn(
              "text-sm leading-snug flex-1 transition-all",
              task.status === "completed"
                ? "line-through text-white/30"
                : "text-white/85"
            )}>
              {task.title}
            </p>

            {/* Menu */}
            {!compact && (
              <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="p-1 rounded-lg hover:bg-white/10 text-white/40 hover:text-white/70 transition-all"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>

                <AnimatePresence>
                  {showMenu && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -5 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -5 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-3 top-10 z-20 glass-strong rounded-xl p-1 shadow-2xl border border-white/10 min-w-[140px]"
                      onMouseLeave={() => setShowMenu(false)}
                    >
                      <button
                        onClick={() => { onEdit?.(task); setShowMenu(false); }}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/10 w-full text-left transition-all"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit task
                      </button>
                      <button
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/10 w-full text-left transition-all"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                        AI breakdown
                      </button>
                      <div className="h-px bg-white/5 my-1" />
                      <button
                        onClick={() => { onDelete?.(task.id); setShowMenu(false); }}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 w-full text-left transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Meta row */}
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            {/* Priority badge */}
            <span className={cn(
              "inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border font-medium",
              priority.bg, priority.color, priority.border
            )}>
              <Flag className="w-2.5 h-2.5" />
              {priority.label}
            </span>

            {/* Status */}
            {task.status === "in_progress" && (
              <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20">
                <Clock className="w-2.5 h-2.5" />
                In progress
              </span>
            )}

            {/* Due date */}
            {task.due_date && (
              <span className={cn(
                "inline-flex items-center gap-1 text-xs",
                overdue ? "text-red-400" : "text-white/35"
              )}>
                {overdue ? <AlertCircle className="w-3 h-3" /> : <Calendar className="w-3 h-3" />}
                {overdue ? "Overdue · " : ""}{formatDate(task.due_date)}
              </span>
            )}

            {/* Description indicator */}
            {task.description && !compact && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-xs text-white/25 hover:text-white/50 flex items-center gap-1 transition-colors ml-auto"
              >
                Details
                <ChevronDown className={cn("w-3 h-3 transition-transform", isExpanded && "rotate-180")} />
              </button>
            )}
          </div>

          {/* Expanded description */}
          <AnimatePresence>
            {isExpanded && task.description && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <p className="text-xs text-white/40 mt-2 leading-relaxed">{task.description}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Left accent bar for priority */}
      <div className={cn(
        "absolute left-0 top-3 bottom-3 w-0.5 rounded-full transition-all",
        task.status !== "completed" && task.priority === "urgent" ? "bg-red-400" :
        task.status !== "completed" && task.priority === "high" ? "bg-amber-400" :
        task.status !== "completed" && task.priority === "medium" ? "bg-blue-400" : "opacity-0"
      )} />
    </motion.div>
  );
}
