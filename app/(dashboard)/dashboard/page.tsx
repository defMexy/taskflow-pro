"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  CheckCircle2, Clock, AlertTriangle, TrendingUp,
  Sparkles, ArrowRight, Target, Flame, Star, Loader2
} from "lucide-react";
import { format, isAfter } from "date-fns";
import { ProgressRing } from "@/components/ui/progress-ring";
import { TaskCard } from "@/components/tasks/task-card";
import { QuickAddTask } from "@/components/tasks/quick-add-task";
import { WeeklyChart } from "@/components/analytics/weekly-chart";
import { AIAssistantCard } from "@/components/ai/ai-assistant-card";
import { useTasks, useUpdateTask, useDeleteTask } from "@/hooks/use-tasks";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function DashboardPage() {
  const [greeting, setGreeting] = useState("Good morning");
  const today = format(new Date(), "EEEE, MMMM d");
  const { data: tasks = [], isLoading } = useTasks();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 17) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === "completed").length,
    inProgress: tasks.filter((t) => t.status === "in_progress").length,
    overdue: tasks.filter((t) =>
      t.due_date && t.status !== "completed" && isAfter(new Date(), new Date(t.due_date))
    ).length,
  };
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
  const activeTasks = tasks.filter((t) => t.status !== "completed").slice(0, 5);

  const STAT_CARDS = [
    { label: "Completed", value: stats.completed, icon: CheckCircle2, color: "text-emerald-400", bg: "from-emerald-500/10 to-emerald-600/5", border: "border-emerald-500/20", glow: "rgba(16, 185, 129, 0.15)" },
    { label: "In Progress", value: stats.inProgress, icon: Clock, color: "text-violet-400", bg: "from-violet-500/10 to-violet-600/5", border: "border-violet-500/20", glow: "rgba(139, 92, 246, 0.15)" },
    { label: "Overdue", value: stats.overdue, icon: AlertTriangle, color: "text-red-400", bg: "from-red-500/10 to-red-600/5", border: "border-red-500/20", glow: "rgba(244, 63, 94, 0.15)" },
    { label: "Total Tasks", value: stats.total, icon: Target, color: "text-blue-400", bg: "from-blue-500/10 to-blue-600/5", border: "border-blue-500/20", glow: "rgba(59, 130, 246, 0.15)" },
  ];

  const handleToggleComplete = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;
    updateTask.mutate({
      id: taskId,
      status: task.status === "completed" ? "todo" : "completed",
      completed_at: task.status === "completed" ? null : new Date().toISOString(),
    });
  };

  const handleDeleteTask = (taskId: string) => {
    deleteTask.mutate(taskId);
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Flame className="w-4 h-4 text-amber-400" />
            <span className="text-white/40 text-sm">Keep going!</span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{greeting} 👋</h1>
          <p className="text-white/40 mt-1">{today} · {activeTasks.length} tasks remaining today</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="glass rounded-2xl px-4 py-3 text-center">
            <ProgressRing progress={completionRate} size={56} strokeWidth={4} />
            <div className="text-xs text-white/40 mt-1">Daily goal</div>
          </div>
        </div>
      </motion.div>

      {/* Stats row */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STAT_CARDS.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              whileHover={{ y: -2, transition: { duration: 0.2 } }}
              className={`glass-elevated rounded-2xl p-4 border ${stat.border} bg-gradient-to-br ${stat.bg} relative overflow-hidden`}
            >
              <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
                style={{ background: `radial-gradient(circle at 50% 50%, ${stat.glow}, transparent 70%)` }} />
              <div className="relative z-10">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${stat.bg} border ${stat.border} flex items-center justify-center mb-3`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className="text-2xl font-bold text-white mb-0.5">
                  {isLoading ? <Loader2 className="w-5 h-5 animate-spin text-white/30" /> : stat.value}
                </div>
                <div className="text-white/40 text-xs">{stat.label}</div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tasks column */}
        <div className="lg:col-span-2 space-y-4">
          <motion.div variants={itemVariants}>
            <QuickAddTask />
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-white font-semibold flex items-center gap-2">
                <span>Today's Tasks</span>
                <span className="glass text-xs text-white/40 px-2 py-0.5 rounded-full">
                  {activeTasks.length} remaining
                </span>
              </h2>
              <Link href="/tasks" className="text-violet-400 text-sm hover:text-violet-300 flex items-center gap-1 transition-colors">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {isLoading ? (
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="glass rounded-xl h-16 animate-pulse" />
                ))}
              </div>
            ) : activeTasks.length === 0 ? (
              <div className="glass rounded-xl p-8 text-center border border-white/5">
                <Sparkles className="w-8 h-8 text-violet-400 mx-auto mb-3" />
                <p className="text-white font-medium mb-1">All caught up!</p>
                <p className="text-white/40 text-sm">No active tasks. Add one below.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {activeTasks.map((task, i) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <TaskCard
                      task={task}
                      onToggleComplete={handleToggleComplete}
                      onDelete={handleDeleteTask}
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          <motion.div variants={itemVariants}>
            <AIAssistantCard />
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="glass-elevated rounded-2xl p-5 border border-white/8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-semibold text-sm">Weekly Progress</h3>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <WeeklyChart />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-elevated rounded-2xl p-5 border border-white/8">
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 text-amber-400" />
              <h3 className="text-white font-semibold text-sm">Productivity Score</h3>
            </div>
            <div className="flex items-end gap-2 mb-3">
              <span className="text-4xl font-bold text-white">{completionRate}</span>
              <span className="text-white/40 text-sm mb-1">/100</span>
            </div>
            <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completionRate}%` }}
                transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
