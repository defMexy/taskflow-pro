"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Sparkles, Flag, Calendar, X, Loader2 } from "lucide-react";
import { useCreateTask } from "@/hooks/use-tasks";

export function QuickAddTask() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const createTask = useCreateTask();

  const handleExpand = () => {
    setIsExpanded(true);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleSubmit = async () => {
    if (!value.trim() || createTask.isPending) return;
    await createTask.mutateAsync({
      title: value.trim(),
      status: "todo",
      priority: "medium",
      order_index: 0,
    });
    setValue("");
    setIsExpanded(false);
  };

  return (
    <motion.div layout className="glass rounded-xl border border-white/8 overflow-hidden">
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          <motion.button
            key="collapsed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleExpand}
            className="flex items-center gap-3 w-full px-4 py-3.5 text-white/35 hover:text-white/55 text-sm transition-all group"
          >
            <div className="w-5 h-5 rounded-full border border-dashed border-white/20 group-hover:border-violet-500/50 flex items-center justify-center transition-colors">
              <Plus className="w-3 h-3 group-hover:text-violet-400 transition-colors" />
            </div>
            <span>Add a task...</span>
            <div className="ml-auto flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <kbd className="glass rounded px-1.5 py-0.5 text-xs">T</kbd>
            </div>
          </motion.button>
        ) : (
          <motion.div
            key="expanded"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="p-4"
          >
            <input
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="What needs to be done?"
              className="w-full bg-transparent text-white placeholder:text-white/25 focus:outline-none text-sm mb-3"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmit();
                if (e.key === "Escape") { setIsExpanded(false); setValue(""); }
              }}
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg glass text-xs text-white/40 hover:text-white/70 transition-all">
                  <Flag className="w-3 h-3" />
                  Priority
                </button>
                <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg glass text-xs text-white/40 hover:text-white/70 transition-all">
                  <Calendar className="w-3 h-3" />
                  Due date
                </button>
                <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg glass text-xs text-violet-400 hover:text-violet-300 transition-all">
                  <Sparkles className="w-3 h-3" />
                  AI
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => { setIsExpanded(false); setValue(""); }}
                  className="p-1.5 text-white/30 hover:text-white/60 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!value.trim() || createTask.isPending}
                  className="px-3 py-1.5 bg-violet-500/20 border border-violet-500/30 text-violet-300 text-xs font-medium rounded-lg hover:bg-violet-500/30 transition-all disabled:opacity-40 flex items-center gap-1.5"
                >
                  {createTask.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
                  Add Task
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
