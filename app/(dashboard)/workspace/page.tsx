"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Users, Plus, Link, Copy, Check, Crown, Shield, User, Mail, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const MEMBERS = [
  { name: "Alex Johnson", email: "alex@company.com", role: "owner", avatar: "AJ", gradient: "from-violet-500 to-indigo-600", online: true },
  { name: "Sarah Chen", email: "sarah@company.com", role: "admin", avatar: "SC", gradient: "from-blue-500 to-cyan-600", online: true },
  { name: "Marcus Rodriguez", email: "marcus@company.com", role: "member", avatar: "MR", gradient: "from-emerald-500 to-teal-600", online: false },
  { name: "Aiko Tanaka", email: "aiko@company.com", role: "member", avatar: "AT", gradient: "from-amber-500 to-orange-600", online: false },
];

const ROLE_CONFIG = {
  owner: { label: "Owner", icon: Crown, color: "text-amber-400", bg: "bg-amber-400/10" },
  admin: { label: "Admin", icon: Shield, color: "text-violet-400", bg: "bg-violet-400/10" },
  member: { label: "Member", icon: User, color: "text-white/50", bg: "bg-white/5" },
};

export default function WorkspacePage() {
  const [copied, setCopied] = useState(false);
  const inviteCode = "taskflow-abc123";

  const handleCopy = () => {
    navigator.clipboard.writeText(`${window.location.origin}/invite/${inviteCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-3xl mx-auto space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-white">Workspace</h1>
        <p className="text-white/40 text-sm mt-0.5">Manage your team and collaboration settings</p>
      </div>

      {/* Invite section */}
      <div className="glass-elevated rounded-2xl p-6 border border-white/8">
        <h2 className="text-white font-semibold mb-1">Invite Members</h2>
        <p className="text-white/40 text-sm mb-4">Share your workspace invite link</p>

        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
            <Link className="w-4 h-4 text-white/30 flex-shrink-0" />
            <span className="text-white/50 text-sm truncate flex-1">
              {typeof window !== "undefined" ? window.location.origin : "https://app.taskflow.pro"}/invite/{inviteCode}
            </span>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-medium rounded-xl hover:from-violet-500 hover:to-indigo-500 transition-all shadow-lg shadow-violet-500/20"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? "Copied!" : "Copy"}
          </motion.button>
        </div>
      </div>

      {/* Members list */}
      <div className="glass-elevated rounded-2xl p-6 border border-white/8">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-white font-semibold">Team Members</h2>
            <p className="text-white/40 text-sm">{MEMBERS.length} members</p>
          </div>
          <button className="flex items-center gap-2 px-3 py-2 glass rounded-xl text-sm text-violet-300 hover:text-violet-200 border border-violet-500/20 hover:bg-violet-500/10 transition-all">
            <Mail className="w-4 h-4" />
            Invite by email
          </button>
        </div>

        <div className="space-y-3">
          {MEMBERS.map((member, i) => {
            const roleConfig = ROLE_CONFIG[member.role as keyof typeof ROLE_CONFIG];
            const RoleIcon = roleConfig.icon;
            return (
              <motion.div
                key={member.email}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/[0.02] transition-all group"
              >
                <div className="relative">
                  <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-xs font-bold`}>
                    {member.avatar}
                  </div>
                  <div className={cn(
                    "absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[hsl(224,71%,6%)]",
                    member.online ? "bg-emerald-400" : "bg-white/20"
                  )} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium">{member.name}</p>
                  <p className="text-white/40 text-xs truncate">{member.email}</p>
                </div>
                <div className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium", roleConfig.bg, roleConfig.color)}>
                  <RoleIcon className="w-3 h-3" />
                  {roleConfig.label}
                </div>
                {member.role !== "owner" && (
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity text-white/30 hover:text-white/60 p-1">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
