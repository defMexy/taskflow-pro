"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, CheckSquare, BarChart3, Settings, Sparkles,
  Plus, LogOut, ArrowRight, Command, LayoutDashboard,
  Target, Users, Calendar
} from "lucide-react";
import { useCommandPalette } from "@/hooks/use-command-palette";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const ACTIONS = [
  { id: "new-task", label: "Create new task", icon: Plus, shortcut: "T", category: "Tasks", color: "text-violet-400" },
  { id: "dashboard", label: "Go to Dashboard", icon: LayoutDashboard, shortcut: "D", category: "Navigate", color: "text-blue-400", href: "/dashboard" },
  { id: "tasks", label: "Go to Tasks", icon: CheckSquare, shortcut: "", category: "Navigate", color: "text-blue-400", href: "/tasks" },
  { id: "analytics", label: "Go to Analytics", icon: BarChart3, shortcut: "", category: "Navigate", color: "text-blue-400", href: "/analytics" },
  { id: "calendar", label: "Go to Calendar", icon: Calendar, shortcut: "", category: "Navigate", color: "text-blue-400", href: "/calendar" },
  { id: "ai-breakdown", label: "AI: Break down a task", icon: Sparkles, shortcut: "A", category: "AI", color: "text-violet-400" },
  { id: "ai-schedule", label: "AI: Suggest schedule", icon: Sparkles, shortcut: "", category: "AI", color: "text-violet-400" },
  { id: "workspace", label: "Manage workspace", icon: Users, shortcut: "", category: "Settings", color: "text-white/60", href: "/workspace" },
  { id: "settings", label: "Open settings", icon: Settings, shortcut: ",", category: "Settings", color: "text-white/60", href: "/settings" },
  { id: "logout", label: "Sign out", icon: LogOut, shortcut: "", category: "Account", color: "text-red-400" },
];

const CATEGORY_COLORS: Record<string, string> = {
  Tasks: "text-violet-400",
  Navigate: "text-blue-400",
  AI: "text-emerald-400",
  Settings: "text-white/40",
  Account: "text-red-400",
};

export function CommandPalette() {
  const { isOpen, close } = useCommandPalette();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();

  const filtered = query
    ? ACTIONS.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()))
    : ACTIONS;

  const handleSelect = useCallback((action: typeof ACTIONS[0]) => {
    if (action.href) router.push(action.href);
    close();
    setQuery("");
    setActiveIndex(0);
  }, [router, close]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) close();
        else useCommandPalette.getState().open();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, close]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      }
      if (e.key === "Enter") {
        if (filtered[activeIndex]) handleSelect(filtered[activeIndex]);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, filtered, activeIndex, handleSelect, close]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Group filtered results by category
  const grouped = filtered.reduce((acc, action) => {
    if (!acc[action.category]) acc[action.category] = [];
    acc[action.category].push(action);
    return acc;
  }, {} as Record<string, typeof ACTIONS>);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4"
          onClick={close}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 500, damping: 35 }}
            className="relative z-10 w-full max-w-xl glass-strong rounded-2xl border border-white/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-4 border-b border-white/10">
              <Search className="w-5 h-5 text-white/40 flex-shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent text-white placeholder:text-white/30 focus:outline-none text-sm"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="text-white/30 hover:text-white/60 text-xs px-2 py-1 glass rounded transition-all"
                >
                  Clear
                </button>
              )}
              <kbd className="glass rounded px-2 py-1 text-xs text-white/25 flex-shrink-0">ESC</kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2 no-scrollbar">
              {filtered.length === 0 ? (
                <div className="text-center py-8 text-white/30 text-sm">
                  No results for "{query}"
                </div>
              ) : (
                Object.entries(grouped).map(([category, actions]) => (
                  <div key={category} className="mb-2">
                    <div className="px-3 py-1.5">
                      <span className={cn("text-xs font-medium uppercase tracking-wider", CATEGORY_COLORS[category])}>
                        {category}
                      </span>
                    </div>
                    {actions.map((action, i) => {
                      const Icon = action.icon;
                      const globalIndex = filtered.indexOf(action);
                      return (
                        <button
                          key={action.id}
                          onClick={() => handleSelect(action)}
                          onMouseEnter={() => setActiveIndex(globalIndex)}
                          className={cn(
                            "flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-left transition-all",
                            activeIndex === globalIndex
                              ? "bg-white/8 text-white"
                              : "text-white/60 hover:text-white/80 hover:bg-white/5"
                          )}
                        >
                          <Icon className={cn("w-4 h-4 flex-shrink-0", action.color)} />
                          <span className="flex-1 text-sm">{action.label}</span>
                          {action.shortcut && (
                            <kbd className="glass rounded px-2 py-0.5 text-xs text-white/25">
                              {action.shortcut}
                            </kbd>
                          )}
                          {activeIndex === globalIndex && (
                            <ArrowRight className="w-3.5 h-3.5 text-white/40" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center gap-4 px-4 py-3 border-t border-white/8">
              <div className="flex items-center gap-1.5 text-white/25 text-xs">
                <kbd className="glass rounded px-1.5 py-0.5">↑↓</kbd>
                <span>navigate</span>
              </div>
              <div className="flex items-center gap-1.5 text-white/25 text-xs">
                <kbd className="glass rounded px-1.5 py-0.5">↵</kbd>
                <span>select</span>
              </div>
              <div className="ml-auto flex items-center gap-1.5 text-white/25 text-xs">
                <Command className="w-3 h-3" />
                <span>K to toggle</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
