"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, Loader2, X, ChevronDown, Brain, Lightbulb, Calendar } from "lucide-react";

const AI_SUGGESTIONS = [
  { icon: Brain, text: "Break down 'Set up CI/CD pipeline' into subtasks", action: "breakdown" },
  { icon: Calendar, text: "Suggest best time for your deep work tasks", action: "schedule" },
  { icon: Lightbulb, text: "You have 3 overdue tasks — want help prioritizing?", action: "prioritize" },
];

export function AIAssistantCard() {
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");
  const [activeAction, setActiveAction] = useState<string | null>(null);

  const handleSend = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResponse("");

    // Simulate AI response — replace with real AI API call
    await new Promise((r) => setTimeout(r, 1500));
    setResponse(
      "Based on your task history and current workload, I suggest focusing on the urgent authentication tests first thing tomorrow morning (9-11 AM). Your focus peaks between 9 AM and noon. The CI/CD pipeline can be batched with other technical tasks in the afternoon."
    );
    setLoading(false);
    setInput("");
  };

  const handleSuggestionClick = async (suggestion: typeof AI_SUGGESTIONS[0]) => {
    setActiveAction(suggestion.action);
    setExpanded(true);
    setLoading(true);
    setResponse("");

    await new Promise((r) => setTimeout(r, 1200));

    const responses: Record<string, string> = {
      breakdown: "Here are 5 subtasks for 'Set up CI/CD pipeline':\n\n1. Choose CI/CD tool (GitHub Actions recommended)\n2. Create workflow YAML for testing\n3. Configure staging environment deployment\n4. Set up production deployment with approval gates\n5. Add status badges to README",
      schedule: "Based on your productivity patterns:\n\n• Deep work: 9–11 AM (your focus peak)\n• Meetings: 1–3 PM\n• Quick tasks: 3–5 PM\n• Review/planning: 5–6 PM",
      prioritize: "Your 3 overdue tasks ranked by impact:\n\n1. Auth module tests (blocks deployment)\n2. API documentation (team dependency)\n3. Database migration (technical debt)",
    };

    setResponse(responses[suggestion.action] || "");
    setLoading(false);
    setActiveAction(null);
  };

  return (
    <div className="glass-elevated rounded-2xl border border-violet-500/15 overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-3 w-full px-5 py-4 hover:bg-white/[0.02] transition-all"
      >
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1 text-left">
          <div className="text-white font-semibold text-sm">AI Assistant</div>
          <div className="text-white/40 text-xs">3 insights available</div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
          <ChevronDown className={`w-4 h-4 text-white/30 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 space-y-4">
              {/* Quick suggestions */}
              <div className="space-y-2">
                {AI_SUGGESTIONS.map((suggestion, i) => {
                  const Icon = suggestion.icon;
                  return (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                      onClick={() => handleSuggestionClick(suggestion)}
                      disabled={loading}
                      className="flex items-start gap-3 w-full text-left p-3 rounded-xl bg-white/[0.03] border border-white/8 hover:border-violet-500/25 hover:bg-violet-500/5 transition-all group disabled:opacity-50"
                    >
                      <Icon className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5 group-hover:text-violet-300 transition-colors" />
                      <span className="text-white/60 text-xs leading-relaxed group-hover:text-white/80 transition-colors">
                        {suggestion.text}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* AI response */}
              <AnimatePresence>
                {(loading || response) && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 rounded-xl bg-violet-500/5 border border-violet-500/20"
                  >
                    {loading ? (
                      <div className="flex items-center gap-2 text-violet-300 text-sm">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Thinking...</span>
                        <div className="flex gap-1 ml-2">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              animate={{ opacity: [0.3, 1, 0.3] }}
                              transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                              className="w-1 h-1 rounded-full bg-violet-400"
                            />
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="relative">
                        <button
                          onClick={() => setResponse("")}
                          className="absolute top-0 right-0 text-white/20 hover:text-white/50 transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                        <p className="text-white/70 text-xs leading-relaxed pr-5 whitespace-pre-line">{response}</p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Free text input */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask AI anything about your tasks..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white/70 placeholder:text-white/25 focus:outline-none focus:border-violet-500/40 text-xs transition-all"
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  disabled={!input.trim() || loading}
                  className="p-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl hover:from-violet-500 hover:to-indigo-500 transition-all disabled:opacity-40 shadow-lg shadow-violet-500/20"
                >
                  {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
