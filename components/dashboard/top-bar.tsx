"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Bell, Plus, Command, Sun, Moon } from "lucide-react";
import { useCommandPalette } from "@/hooks/use-command-palette";

export function TopBar() {
  const { open: openPalette } = useCommandPalette();
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex items-center gap-3 px-6 py-3 border-b border-white/5 bg-[hsl(224,71%,4%)/80] backdrop-blur-md sticky top-0 z-20"
    >
      {/* Search / Command palette trigger */}
      <button
        onClick={openPalette}
        className="flex items-center gap-3 flex-1 max-w-sm px-4 py-2 glass rounded-xl text-white/30 hover:text-white/50 hover:border-white/15 transition-all text-sm group"
      >
        <Search className="w-4 h-4 group-hover:text-violet-400 transition-colors" />
        <span>Search or run a command...</span>
        <div className="ml-auto flex items-center gap-1">
          <kbd className="glass rounded px-1.5 py-0.5 text-xs">⌘</kbd>
          <kbd className="glass rounded px-1.5 py-0.5 text-xs">K</kbd>
        </div>
      </button>

      <div className="flex-1" />

      {/* Right actions */}
      <div className="flex items-center gap-2">
        <div className="text-white/25 text-sm font-mono tabular-nums">{time}</div>

        {/* Quick add */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-300 hover:bg-violet-500/20 transition-all text-sm"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">New Task</span>
        </motion.button>

        {/* Notifications */}
        <button className="relative p-2 glass rounded-xl text-white/50 hover:text-white/80 transition-all">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-violet-400" />
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold cursor-pointer">
          U
        </div>
      </div>
    </motion.header>
  );
}
