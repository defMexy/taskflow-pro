"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  User, Bell, Shield, Palette, Keyboard, Zap,
  CreditCard, Trash2, Save, Camera, Check, Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "shortcuts", label: "Shortcuts", icon: Keyboard },
  { id: "ai", label: "AI & Automation", icon: Zap },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
];

const SHORTCUTS = [
  { action: "Open Command Palette", key: "⌘K" },
  { action: "New Task", key: "T" },
  { action: "Search", key: "⌘F" },
  { action: "Go to Dashboard", key: "⌘1" },
  { action: "Go to Tasks", key: "⌘2" },
  { action: "Go to Analytics", key: "⌘3" },
  { action: "Toggle Sidebar", key: "⌘\\" },
  { action: "Mark task complete", key: "Space" },
  { action: "Delete selected task", key: "Del" },
  { action: "AI Breakdown", key: "⌘J" },
];

export default function SettingsPage() {
  const supabase = createClient();
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [initials, setInitials] = useState("?");

  // Load user from Supabase on mount
  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) return;
      setEmail(user.email ?? "");
      const name = user.user_metadata?.full_name ?? user.user_metadata?.name ?? "";
      setFullName(name);
      setBio(user.user_metadata?.bio ?? "");
      setInitials(name ? name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2) : (user.email?.[0] ?? "?").toUpperCase());
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    const { error } = await supabase.auth.updateUser({
      data: { full_name: fullName, bio },
    });
    setSaving(false);
    if (!error) {
      setSaved(true);
      setInitials(fullName ? fullName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : "?");
      setTimeout(() => setSaved(false), 2500);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Settings</h1>
        <p className="text-white/40 text-sm mt-0.5">Manage your account and preferences</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar tabs */}
        <div className="w-48 flex-shrink-0 space-y-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm transition-all text-left",
                  activeTab === tab.id
                    ? "bg-violet-500/15 text-violet-300 border border-violet-500/20"
                    : "text-white/50 hover:text-white/80 hover:bg-white/5"
                )}
              >
                <Icon className={cn("w-4 h-4", activeTab === tab.id ? "text-violet-400" : "text-white/30")} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {activeTab === "profile" && (
            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
              <div className="glass-elevated rounded-2xl p-6 border border-white/8">
                <h2 className="text-white font-semibold mb-5">Profile Information</h2>

                {/* Avatar */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold">
                      {initials}
                    </div>
                    <button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all">
                      <Camera className="w-3 h-3 text-white/60" />
                    </button>
                  </div>
                  <div>
                    <p className="text-white font-medium">Profile photo</p>
                    <p className="text-white/40 text-xs mt-0.5">PNG, JPG up to 5MB</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white/60 mb-2">Full name</label>
                      <input
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-violet-500/50 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white/60 mb-2">Email</label>
                      <input
                        value={email}
                        readOnly
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white/50 text-sm cursor-not-allowed"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/60 mb-2">Bio</label>
                    <textarea
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      rows={3}
                      placeholder="Tell us a bit about yourself..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-violet-500/50 transition-all resize-none placeholder:text-white/25"
                    />
                  </div>
                </div>

                <div className="flex justify-end mt-5">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium rounded-xl hover:from-violet-500 hover:to-indigo-500 transition-all shadow-lg shadow-violet-500/20 disabled:opacity-50"
                  >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                    {saved ? "Saved!" : "Save changes"}
                  </motion.button>
                </div>
              </div>

              {/* Danger zone */}
              <div className="glass-elevated rounded-2xl p-6 border border-red-500/15">
                <h2 className="text-red-400 font-semibold mb-2">Danger Zone</h2>
                <p className="text-white/40 text-sm mb-4">These actions are irreversible. Please proceed with caution.</p>
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-500/30 text-red-400 text-sm hover:bg-red-500/10 transition-all">
                  <Trash2 className="w-4 h-4" />
                  Delete account
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === "shortcuts" && (
            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
              <div className="glass-elevated rounded-2xl p-6 border border-white/8">
                <h2 className="text-white font-semibold mb-5">Keyboard Shortcuts</h2>
                <div className="space-y-1">
                  {SHORTCUTS.map((s, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="flex items-center justify-between py-3 border-b border-white/5 last:border-0"
                    >
                      <span className="text-white/60 text-sm">{s.action}</span>
                      <kbd className="glass rounded-lg px-2.5 py-1.5 text-xs text-white/60 font-mono">
                        {s.key}
                      </kbd>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "ai" && (
            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
              <div className="glass-elevated rounded-2xl p-6 border border-white/8 space-y-6">
                <h2 className="text-white font-semibold">AI & Automation</h2>
                {[
                  { label: "Smart task suggestions", desc: "Get AI suggestions based on your task history", enabled: true },
                  { label: "Auto-priority detection", desc: "AI automatically suggests priority levels", enabled: true },
                  { label: "Smart scheduling", desc: "AI suggests optimal times for your tasks", enabled: false },
                  { label: "Weekly AI digest", desc: "Get a weekly AI-powered productivity report", enabled: true },
                ].map((feature, i) => (
                  <div key={i} className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-white font-medium text-sm">{feature.label}</p>
                      <p className="text-white/40 text-xs mt-0.5">{feature.desc}</p>
                    </div>
                    <div className={cn("w-11 h-6 rounded-full cursor-pointer transition-all flex-shrink-0 relative", feature.enabled ? "bg-violet-500" : "bg-white/10")}>
                      <div className={cn("absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform", feature.enabled ? "translate-x-6" : "translate-x-1")} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {(activeTab === "notifications" || activeTab === "appearance" || activeTab === "security" || activeTab === "billing") && (
            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="glass-elevated rounded-2xl p-12 border border-white/8 text-center">
              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-violet-400" />
              </div>
              <h3 className="text-white font-semibold mb-2">Coming Soon</h3>
              <p className="text-white/40 text-sm">This section is being built. Check back soon!</p>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
