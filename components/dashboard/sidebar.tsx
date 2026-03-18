"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, CheckSquare, BarChart3, Settings,
  Target, Plus, ChevronDown, Sparkles, Users, Inbox,
  Calendar, Hash, Star, LogOut, ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const NAV_ITEMS = [
  {
    section: "Workspace",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
      { icon: Inbox, label: "Inbox", href: "/inbox", badge: 3 },
      { icon: CheckSquare, label: "My Tasks", href: "/tasks" },
      { icon: Calendar, label: "Calendar", href: "/calendar" },
    ],
  },
  {
    section: "Insights",
    items: [
      { icon: BarChart3, label: "Analytics", href: "/analytics" },
      { icon: Sparkles, label: "AI Assistant", href: "/ai", badge: "NEW" },
    ],
  },
  {
    section: "Organization",
    items: [
      { icon: Hash, label: "Tags", href: "/tags" },
      { icon: Star, label: "Favorites", href: "/favorites" },
      { icon: Users, label: "Workspace", href: "/workspace" },
    ],
  },
];

const PROJECTS = [
  { name: "Product Design", color: "bg-violet-500", count: 8 },
  { name: "Engineering", color: "bg-blue-500", count: 14 },
  { name: "Marketing", color: "bg-emerald-500", count: 5 },
  { name: "Research", color: "bg-amber-500", count: 3 },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [expandedSections, setExpandedSections] = useState<string[]>(["Workspace", "Insights"]);
  const [showProjects, setShowProjects] = useState(true);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-60 flex-shrink-0 h-full flex flex-col border-r border-white/5 bg-[hsl(224,71%,3%)]"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/5">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
          <Target className="w-4 h-4 text-white" />
        </div>
        <div>
          <div className="text-white font-semibold text-sm leading-none">TaskFlow Pro</div>
          <div className="text-white/30 text-xs mt-0.5">Workspace</div>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-white/30 ml-auto" />
      </div>

      {/* Quick add */}
      <div className="px-3 py-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-violet-600/20 to-indigo-600/20 border border-violet-500/20 text-violet-300 text-sm font-medium hover:from-violet-600/30 hover:to-indigo-600/30 transition-all"
        >
          <Plus className="w-4 h-4" />
          New Task
          <kbd className="ml-auto text-xs glass rounded px-1.5 py-0.5 text-white/30">T</kbd>
        </motion.button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1 no-scrollbar">
        {NAV_ITEMS.map((group) => (
          <div key={group.section} className="mb-4">
            <button
              onClick={() => toggleSection(group.section)}
              className="flex items-center gap-1.5 px-2 py-1 w-full text-left"
            >
              <span className="text-xs font-medium text-white/25 uppercase tracking-wider flex-1">
                {group.section}
              </span>
              <ChevronRight
                className={cn(
                  "w-3 h-3 text-white/20 transition-transform",
                  expandedSections.includes(group.section) && "rotate-90"
                )}
              />
            </button>

            <AnimatePresence initial={false}>
              {expandedSections.includes(group.section) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden mt-1 space-y-0.5"
                >
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all group",
                          isActive
                            ? "bg-violet-500/15 text-violet-300 border border-violet-500/20"
                            : "text-white/50 hover:text-white/80 hover:bg-white/5"
                        )}
                      >
                        <Icon className={cn("w-4 h-4 flex-shrink-0", isActive ? "text-violet-400" : "text-white/30 group-hover:text-white/50")} />
                        <span className="flex-1 truncate">{item.label}</span>
                        {item.badge && (
                          <span className={cn(
                            "text-xs px-1.5 py-0.5 rounded-full font-medium",
                            typeof item.badge === "number"
                              ? "bg-violet-500/20 text-violet-300"
                              : "bg-emerald-500/20 text-emerald-300"
                          )}>
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}

        {/* Projects */}
        <div className="mb-4">
          <div className="flex items-center gap-1.5 px-2 py-1">
            <button
              onClick={() => setShowProjects(!showProjects)}
              className="flex items-center gap-1.5 flex-1 text-left"
            >
              <span className="text-xs font-medium text-white/25 uppercase tracking-wider flex-1">
                Projects
              </span>
              <ChevronRight className={cn("w-3 h-3 text-white/20 transition-transform", showProjects && "rotate-90")} />
            </button>
            <button className="text-white/20 hover:text-white/50 transition-colors p-0.5 rounded">
              <Plus className="w-3 h-3" />
            </button>
          </div>

          <AnimatePresence initial={false}>
            {showProjects && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden mt-1 space-y-0.5"
              >
                {PROJECTS.map((project) => (
                  <button
                    key={project.name}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-white/50 hover:text-white/80 hover:bg-white/5 w-full text-left transition-all group"
                  >
                    <div className={cn("w-2 h-2 rounded-sm flex-shrink-0", project.color)} />
                    <span className="flex-1 truncate">{project.name}</span>
                    <span className="text-xs text-white/25 group-hover:text-white/40">{project.count}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Bottom section */}
      <div className="border-t border-white/5 p-3 space-y-1">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-white/50 hover:text-white/80 hover:bg-white/5 transition-all"
        >
          <Settings className="w-4 h-4 text-white/30" />
          Settings
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-all w-full text-left"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>

        {/* User profile */}
        <div className="flex items-center gap-3 px-3 py-3 mt-2 glass rounded-xl">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            U
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white text-xs font-medium truncate">User</div>
            <div className="text-white/30 text-xs truncate">Free Plan</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
