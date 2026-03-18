"use client";

import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from "recharts";
import { TrendingUp, TrendingDown, Award, Flame, Target, Clock, CheckCircle2, Zap } from "lucide-react";

const WEEKLY_DATA = [
  { day: "Mon", completed: 8, created: 5 },
  { day: "Tue", completed: 12, created: 10 },
  { day: "Wed", completed: 6, created: 8 },
  { day: "Thu", completed: 15, created: 12 },
  { day: "Fri", completed: 10, created: 7 },
  { day: "Sat", completed: 4, created: 3 },
  { day: "Sun", completed: 7, created: 5 },
];

const MONTHLY_DATA = [
  { month: "Aug", completed: 48, created: 60 },
  { month: "Sep", completed: 62, created: 58 },
  { month: "Oct", completed: 74, created: 80 },
  { month: "Nov", completed: 89, created: 92 },
  { month: "Dec", completed: 95, created: 87 },
  { month: "Jan", completed: 112, created: 105 },
  { month: "Feb", completed: 98, created: 115 },
  { month: "Mar", completed: 130, created: 120 },
];

const CATEGORY_DATA = [
  { name: "Engineering", value: 42, color: "#8b5cf6" },
  { name: "Design", value: 28, color: "#6366f1" },
  { name: "Marketing", value: 18, color: "#3b82f6" },
  { name: "Research", value: 12, color: "#06b6d4" },
];

const PRIORITY_DATA = [
  { priority: "Urgent", count: 8, color: "#f87171" },
  { priority: "High", count: 22, color: "#fbbf24" },
  { priority: "Medium", count: 45, color: "#60a5fa" },
  { priority: "Low", count: 15, color: "#94a3b8" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-strong rounded-xl p-3 border border-white/15 shadow-xl">
        <p className="text-white/70 text-xs mb-2 font-medium">{label}</p>
        {payload.map((entry: any) => (
          <div key={entry.name} className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
            <span className="text-white/50 capitalize">{entry.name}:</span>
            <span className="text-white font-medium">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const METRIC_CARDS = [
  {
    label: "Completion Rate",
    value: "87%",
    change: "+12%",
    positive: true,
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "from-emerald-500/10 to-emerald-600/5",
    border: "border-emerald-500/20",
  },
  {
    label: "Tasks This Week",
    value: "62",
    change: "+8",
    positive: true,
    icon: Target,
    color: "text-violet-400",
    bg: "from-violet-500/10 to-violet-600/5",
    border: "border-violet-500/20",
  },
  {
    label: "Avg. Completion Time",
    value: "2.4h",
    change: "-18min",
    positive: true,
    icon: Clock,
    color: "text-blue-400",
    bg: "from-blue-500/10 to-blue-600/5",
    border: "border-blue-500/20",
  },
  {
    label: "Current Streak",
    value: "7 days",
    change: "+3 days",
    positive: true,
    icon: Flame,
    color: "text-amber-400",
    bg: "from-amber-500/10 to-amber-600/5",
    border: "border-amber-500/20",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function AnalyticsPage() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-6xl mx-auto space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold text-white tracking-tight">Analytics</h1>
        <p className="text-white/40 text-sm mt-0.5">Track your productivity patterns and trends</p>
      </motion.div>

      {/* Metric cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {METRIC_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              whileHover={{ y: -2 }}
              className={`glass-elevated rounded-2xl p-4 border ${card.border} bg-gradient-to-br ${card.bg}`}
            >
              <div className="flex items-start justify-between mb-3">
                <Icon className={`w-5 h-5 ${card.color}`} />
                <span className={`text-xs font-medium ${card.positive ? "text-emerald-400" : "text-red-400"}`}>
                  {card.positive ? "↑" : "↓"} {card.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-white mb-0.5">{card.value}</div>
              <div className="text-white/40 text-xs">{card.label}</div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Task completion area chart — full width */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 glass-elevated rounded-2xl p-5 border border-white/8"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white font-semibold">Task Activity</h3>
              <p className="text-white/40 text-xs mt-0.5">Completed vs Created over 8 months</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs text-white/40">
                <div className="w-2.5 h-2.5 rounded-full bg-violet-500" />
                Completed
              </div>
              <div className="flex items-center gap-1.5 text-xs text-white/40">
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500/50" />
                Created
              </div>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={MONTHLY_DATA} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
              <defs>
                <linearGradient id="completedGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="createdGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="completed" stroke="#8b5cf6" strokeWidth={2} fill="url(#completedGradient)" dot={false} />
              <Area type="monotone" dataKey="created" stroke="#6366f1" strokeWidth={2} strokeDasharray="4 4" fill="url(#createdGradient)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category pie chart */}
        <motion.div
          variants={itemVariants}
          className="glass-elevated rounded-2xl p-5 border border-white/8"
        >
          <h3 className="text-white font-semibold mb-1">By Category</h3>
          <p className="text-white/40 text-xs mb-4">Task distribution</p>

          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={CATEGORY_DATA}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
              >
                {CATEGORY_DATA.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          <div className="space-y-2 mt-2">
            {CATEGORY_DATA.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
                <span className="text-white/60 text-xs flex-1">{item.name}</span>
                <span className="text-white/80 text-xs font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Weekly bar chart */}
        <motion.div
          variants={itemVariants}
          className="glass-elevated rounded-2xl p-5 border border-white/8"
        >
          <h3 className="text-white font-semibold mb-1">This Week</h3>
          <p className="text-white/40 text-xs mb-4">Daily task completion</p>

          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={WEEKLY_DATA} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="completed" fill="#8b5cf6" radius={[6, 6, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Priority breakdown */}
        <motion.div
          variants={itemVariants}
          className="glass-elevated rounded-2xl p-5 border border-white/8"
        >
          <h3 className="text-white font-semibold mb-1">Priority Breakdown</h3>
          <p className="text-white/40 text-xs mb-4">Tasks by urgency level</p>

          <div className="space-y-3">
            {PRIORITY_DATA.map((item) => {
              const total = PRIORITY_DATA.reduce((s, i) => s + i.count, 0);
              const pct = Math.round((item.count / total) * 100);
              return (
                <div key={item.priority}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                      <span className="text-white/70 text-sm">{item.priority}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-white/40 text-xs">{item.count} tasks</span>
                      <span className="text-white/80 text-xs font-medium w-8 text-right">{pct}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ background: item.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Productivity insight */}
          <div className="mt-5 p-3 rounded-xl bg-violet-500/5 border border-violet-500/15">
            <div className="flex items-start gap-2">
              <Zap className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-violet-300 text-xs font-medium mb-0.5">AI Insight</p>
                <p className="text-white/50 text-xs leading-relaxed">
                  You complete urgent tasks 40% faster than average. Consider batching high-priority work in the mornings.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
