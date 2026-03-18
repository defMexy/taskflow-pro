"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowRight, Sparkles, Zap, Users, BarChart3, Brain,
  CheckCircle2, Star, ChevronRight, Globe, Shield, Clock,
  Play, Command, Layout, Target, TrendingUp
} from "lucide-react";

const FEATURES = [
  {
    icon: Brain,
    title: "AI-Powered Intelligence",
    description: "Smart task breakdown, scheduling suggestions, and pattern recognition that learns from how you work.",
    gradient: "from-violet-500 to-purple-600",
    glow: "rgba(139, 92, 246, 0.4)",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Keyboard-first design with command palette. Add, edit, and complete tasks without lifting your hands.",
    gradient: "from-amber-500 to-orange-600",
    glow: "rgba(245, 158, 11, 0.4)",
  },
  {
    icon: Users,
    title: "Real-Time Collaboration",
    description: "Work together with live updates, shared boards, and instant sync across all devices.",
    gradient: "from-blue-500 to-cyan-600",
    glow: "rgba(59, 130, 246, 0.4)",
  },
  {
    icon: BarChart3,
    title: "Deep Analytics",
    description: "Visualize your productivity patterns, track completion rates, and identify your peak performance hours.",
    gradient: "from-emerald-500 to-teal-600",
    glow: "rgba(16, 185, 129, 0.4)",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "End-to-end encryption, SSO, audit logs, and enterprise-grade access controls.",
    gradient: "from-rose-500 to-pink-600",
    glow: "rgba(244, 63, 94, 0.4)",
  },
  {
    icon: Globe,
    title: "Works Everywhere",
    description: "Native apps for web, desktop, and mobile. Offline support with instant sync when you reconnect.",
    gradient: "from-indigo-500 to-violet-600",
    glow: "rgba(99, 102, 241, 0.4)",
  },
];

const STATS = [
  { value: "50K+", label: "Active Users" },
  { value: "2M+", label: "Tasks Completed" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.9★", label: "User Rating" },
];

const TESTIMONIALS = [
  {
    quote: "TaskFlow Pro completely transformed how our engineering team operates. The AI suggestions are genuinely useful.",
    author: "Sarah Chen",
    role: "CTO at Vercel",
    avatar: "SC",
    gradient: "from-violet-500 to-indigo-600",
  },
  {
    quote: "I've tried every productivity app. Nothing comes close to the polish and intelligence of TaskFlow Pro.",
    author: "Marcus Rodriguez",
    role: "Designer at Linear",
    avatar: "MR",
    gradient: "from-blue-500 to-cyan-600",
  },
  {
    quote: "The real-time collaboration features let our distributed team work as if we're in the same room.",
    author: "Aiko Tanaka",
    role: "PM at Notion",
    avatar: "AT",
    gradient: "from-emerald-500 to-teal-600",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
      >
        <div className="glass rounded-2xl px-6 py-3 flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
            <Target className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-white text-sm tracking-tight">TaskFlow Pro</span>
        </div>

        <div className="glass rounded-2xl px-6 py-3 hidden md:flex items-center gap-6">
          {["Features", "Pricing", "Docs", "Blog"].map((item) => (
            <a key={item} href="#" className="text-sm text-white/60 hover:text-white/90 transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="glass rounded-2xl px-2 py-2 flex items-center gap-2">
          <Link
            href="/login"
            className="px-4 py-2 text-sm text-white/70 hover:text-white transition-colors rounded-xl"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl hover:from-violet-500 hover:to-indigo-500 transition-all"
          >
            Get Started
          </Link>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Background orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
            }}
          />
          <motion.div
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
            }}
          />
          {/* Grid lines */}
          <div className="absolute inset-0 grid-lines opacity-50" />
        </div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 glass rounded-full px-5 py-2.5 mb-8"
          >
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="text-sm text-white/70">
              Introducing AI-powered task intelligence
            </span>
            <ChevronRight className="w-4 h-4 text-white/40" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-6xl md:text-8xl font-bold tracking-tight mb-6 leading-none"
          >
            <span className="text-white">Productivity</span>
            <br />
            <span className="gradient-text">reimagined</span>
            <br />
            <span className="text-white/40">with AI</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            The platform built for ambitious teams. Intelligent task management,
            real-time collaboration, and AI-powered insights that help you ship faster.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/register"
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium rounded-2xl hover:from-violet-500 hover:to-indigo-500 transition-all duration-200 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:-translate-y-0.5"
            >
              <span>Start for free</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="flex items-center gap-3 px-8 py-4 glass text-white/80 font-medium rounded-2xl hover:text-white hover:border-white/20 transition-all duration-200 hover:-translate-y-0.5">
              <Play className="w-4 h-4" />
              <span>Watch demo</span>
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-10 border-t border-white/5"
          >
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-sm text-white/40">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Dashboard Preview */}
      <section className="relative py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-b from-violet-500/5 to-transparent pointer-events-none" />
            {/* Mock dashboard UI */}
            <div className="bg-[hsl(224,71%,6%)] p-6">
              {/* Mock header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600" />
                  <div className="h-4 w-32 rounded-full bg-white/10 shimmer" />
                </div>
                <div className="flex gap-2">
                  <div className="h-8 w-24 rounded-lg bg-white/5 shimmer" />
                  <div className="h-8 w-8 rounded-lg bg-violet-500/20 shimmer" />
                </div>
              </div>
              {/* Mock content grid */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                {[
                  { color: "from-violet-500/20 to-indigo-500/20", label: "12 Tasks Today", sub: "3 completed" },
                  { color: "from-emerald-500/20 to-teal-500/20", label: "85% Done", sub: "weekly goal" },
                  { color: "from-amber-500/20 to-orange-500/20", label: "4 Overdue", sub: "need attention" },
                ].map((card, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i }}
                    className={`p-4 rounded-xl bg-gradient-to-br ${card.color} border border-white/5`}
                  >
                    <div className="text-white font-semibold text-sm mb-1">{card.label}</div>
                    <div className="text-white/40 text-xs">{card.sub}</div>
                  </motion.div>
                ))}
              </div>
              {/* Mock task list */}
              <div className="space-y-2">
                {[
                  { title: "Review design system components", priority: "high", done: true },
                  { title: "Write API documentation", priority: "medium", done: false },
                  { title: "Set up CI/CD pipeline", priority: "urgent", done: false },
                  { title: "User research interviews", priority: "low", done: false },
                ].map((task, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * i }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5"
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${task.done ? "bg-emerald-500 border-emerald-500" : "border-white/20"}`}>
                      {task.done && <CheckCircle2 className="w-3 h-3 text-white" />}
                    </div>
                    <span className={`text-sm flex-1 ${task.done ? "line-through text-white/30" : "text-white/70"}`}>
                      {task.title}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      task.priority === "urgent" ? "bg-red-400/20 text-red-400" :
                      task.priority === "high" ? "bg-amber-400/20 text-amber-400" :
                      task.priority === "medium" ? "bg-blue-400/20 text-blue-400" :
                      "bg-slate-400/20 text-slate-400"
                    }`}>
                      {task.priority}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-violet-400" />
              <span className="text-xs text-white/60">Everything you need</span>
            </div>
            <h2 className="text-5xl font-bold text-white mb-4 tracking-tight">
              Built for how you
              <br />
              <span className="gradient-text">actually work</span>
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Every feature is designed with your workflow in mind, not the other way around.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  onHoverStart={() => setHoveredFeature(i)}
                  onHoverEnd={() => setHoveredFeature(null)}
                  className="relative glass rounded-2xl p-6 cursor-pointer transition-all duration-300 group overflow-hidden"
                  style={{
                    boxShadow: hoveredFeature === i ? `0 0 40px ${feature.glow}` : "none",
                  }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Command Palette Showcase */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6">
              <Command className="w-3.5 h-3.5 text-violet-400" />
              <span className="text-xs text-white/60">Keyboard-first design</span>
            </div>
            <h2 className="text-5xl font-bold text-white mb-4 tracking-tight">
              Do anything with
              <br />
              <span className="gradient-text">⌘K</span>
            </h2>
            <p className="text-white/40 text-lg mb-12">
              Launch the command palette to create tasks, navigate, use AI features,
              and more — all without leaving your keyboard.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Glow effect behind */}
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-indigo-500/20 rounded-3xl blur-3xl" />
            <div className="relative glass-strong rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex items-center gap-3 p-4 border-b border-white/10">
                <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center">
                  <Command className="w-2.5 h-2.5 text-white/60" />
                </div>
                <input
                  placeholder="Type a command or search..."
                  className="flex-1 bg-transparent text-white/60 text-sm outline-none placeholder:text-white/30"
                  readOnly
                />
                <kbd className="glass rounded px-2 py-1 text-xs text-white/30">ESC</kbd>
              </div>
              <div className="p-2">
                {[
                  { icon: "✦", label: "Create new task", shortcut: "T", category: "Task" },
                  { icon: "🤖", label: "AI: Break down this task", shortcut: "A", category: "AI" },
                  { icon: "📊", label: "Go to Analytics", shortcut: "", category: "Navigate" },
                  { icon: "⚙️", label: "Open Settings", shortcut: ",", category: "Settings" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i }}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl ${i === 0 ? "bg-violet-500/20 border border-violet-500/30" : "hover:bg-white/5"} cursor-pointer group`}
                  >
                    <span className="text-base w-6 text-center">{item.icon}</span>
                    <span className={`flex-1 text-sm text-left ${i === 0 ? "text-white" : "text-white/60"}`}>
                      {item.label}
                    </span>
                    <span className="text-xs text-white/30 glass rounded px-2 py-0.5">{item.category}</span>
                    {item.shortcut && (
                      <kbd className="glass rounded px-2 py-0.5 text-xs text-white/30">{item.shortcut}</kbd>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-white mb-4 tracking-tight">
              Loved by builders
              <br />
              <span className="gradient-text">worldwide</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial, i) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 flex flex-col gap-4"
              >
                <div className="flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed flex-1">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                  <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white text-xs font-bold`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">{testimonial.author}</div>
                    <div className="text-white/40 text-xs">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="relative glass-strong rounded-3xl p-12 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-indigo-500/10" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -top-20 -right-20 w-60 h-60 rounded-full border border-violet-500/10"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full border border-indigo-500/10"
            />
            <div className="relative z-10">
              <div className="text-5xl mb-6">⚡</div>
              <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">
                Ready to ship faster?
              </h2>
              <p className="text-white/50 mb-8 text-lg">
                Join 50,000+ teams already using TaskFlow Pro to be more productive.
              </p>
              <Link
                href="/register"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-medium rounded-2xl hover:from-violet-500 hover:to-indigo-500 transition-all duration-200 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:-translate-y-0.5 group"
              >
                <span>Get started for free</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <p className="text-white/30 text-sm mt-4">No credit card required. Free forever plan available.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
              <Target className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-white text-sm">TaskFlow Pro</span>
          </div>
          <p className="text-white/30 text-sm">© 2025 TaskFlow Pro. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Status"].map((item) => (
              <a key={item} href="#" className="text-sm text-white/30 hover:text-white/60 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
