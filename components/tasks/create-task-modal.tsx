"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { X, Calendar, Flag, Sparkles, Plus, Loader2, Tag, AlignLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Task, Priority, TaskStatus } from "@/types";

interface CreateTaskModalProps {
  onClose: () => void;
  onSave: (task: Omit<Task, "id" | "user_id" | "created_at" | "updated_at">) => void;
}

const PRIORITIES: { value: Priority; label: string; color: string; dot: string }[] = [
  { value: "low", label: "Low", color: "text-slate-400", dot: "bg-slate-400" },
  { value: "medium", label: "Medium", color: "text-blue-400", dot: "bg-blue-400" },
  { value: "high", label: "High", color: "text-amber-400", dot: "bg-amber-400" },
  { value: "urgent", label: "Urgent", color: "text-red-400", dot: "bg-red-400" },
];

export function CreateTaskModal({ onClose, onSave }: CreateTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState("");
  const [status] = useState<TaskStatus>("todo");
  const [showDescription, setShowDescription] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({
      title: title.trim(),
      description: description || null,
      priority,
      status,
      due_date: dueDate || null,
      completed_at: null,
      category_id: null,
      parent_task_id: null,
      recurrence: "none",
      order_index: 0,
    });
  };

  const handleAISuggest = async () => {
    if (!title.trim()) return;
    setAiLoading(true);
    // Simulate AI response — connect to real AI API
    await new Promise((r) => setTimeout(r, 1200));
    setAiSuggestions([
      `Research and gather requirements for "${title}"`,
      `Create initial outline or wireframe`,
      `Get stakeholder feedback`,
      `Implement first iteration`,
      `Review and iterate based on feedback`,
    ]);
    setAiLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="relative z-10 w-full max-w-lg glass-strong rounded-2xl border border-white/12 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/8">
          <h2 className="text-white font-semibold">Create Task</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/40 hover:text-white/70 hover:bg-white/10 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <div className="p-5 space-y-4">
          {/* Title */}
          <div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title..."
              autoFocus
              className="w-full bg-transparent text-white text-lg font-medium placeholder:text-white/25 focus:outline-none"
              onKeyDown={(e) => {
                if (e.key === "Enter" && title.trim()) handleSave();
                if (e.key === "Escape") onClose();
              }}
            />
          </div>

          {/* Description toggle */}
          {!showDescription ? (
            <button
              onClick={() => setShowDescription(true)}
              className="flex items-center gap-2 text-white/30 hover:text-white/50 text-sm transition-colors"
            >
              <AlignLeft className="w-4 h-4" />
              Add description
            </button>
          ) : (
            <motion.textarea
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more details..."
              rows={3}
              className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-white/70 placeholder:text-white/25 focus:outline-none focus:border-white/20 transition-all text-sm resize-none"
            />
          )}

          {/* Priority & Date row */}
          <div className="flex items-center gap-3 flex-wrap">
            {/* Priority selector */}
            <div className="flex items-center gap-1.5">
              <Flag className="w-4 h-4 text-white/30" />
              <div className="flex gap-1">
                {PRIORITIES.map((p) => (
                  <button
                    key={p.value}
                    onClick={() => setPriority(p.value)}
                    className={cn(
                      "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all",
                      priority === p.value
                        ? `${p.color} bg-white/10 border border-white/20`
                        : "text-white/30 hover:text-white/50"
                    )}
                  >
                    <div className={cn("w-1.5 h-1.5 rounded-full", p.dot)} />
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Due date */}
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-white/30" />
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="bg-transparent text-sm text-white/50 focus:outline-none focus:text-white/80 transition-colors"
            />
          </div>

          {/* AI breakdown */}
          {title.trim().length > 5 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-violet-500/5 border border-violet-500/20 p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-violet-400" />
                  <span className="text-sm text-violet-300 font-medium">AI Task Breakdown</span>
                </div>
                <button
                  onClick={handleAISuggest}
                  disabled={aiLoading}
                  className="text-xs text-violet-400 hover:text-violet-300 disabled:opacity-50 flex items-center gap-1.5"
                >
                  {aiLoading ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Sparkles className="w-3 h-3" />
                  )}
                  {aiLoading ? "Generating..." : "Generate subtasks"}
                </button>
              </div>

              {aiSuggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-2"
                >
                  {aiSuggestions.map((suggestion, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-center gap-2.5 text-sm text-white/60"
                    >
                      <Plus className="w-3.5 h-3.5 text-violet-400 flex-shrink-0" />
                      {suggestion}
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {!aiSuggestions.length && !aiLoading && (
                <p className="text-xs text-white/30">
                  Let AI break down this task into actionable subtasks
                </p>
              )}
            </motion.div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-white/8">
          <div className="flex items-center gap-2 text-white/25 text-xs">
            <kbd className="glass rounded px-1.5 py-0.5">↵</kbd>
            <span>to save</span>
            <span className="mx-1">·</span>
            <kbd className="glass rounded px-1.5 py-0.5">ESC</kbd>
            <span>to cancel</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-white/50 hover:text-white/80 transition-colors"
            >
              Cancel
            </button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSave}
              disabled={!title.trim()}
              className="px-5 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium rounded-xl hover:from-violet-500 hover:to-indigo-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-violet-500/20"
            >
              Create Task
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
