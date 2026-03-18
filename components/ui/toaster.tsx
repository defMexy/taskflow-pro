"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, X } from "lucide-react";
import { useState, useEffect } from "react";

interface Toast {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "destructive";
}

let globalToasts: Toast[] = [];
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function notify() {
  listeners.forEach((cb) => cb());
}

export function toast(t: Omit<Toast, "id">) {
  const id = crypto.randomUUID();
  globalToasts = [...globalToasts, { ...t, id }];
  notify();
  setTimeout(() => {
    globalToasts = globalToasts.filter((toast) => toast.id !== id);
    notify();
  }, 4500);
}

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    return subscribe(() => setToasts([...globalToasts]));
  }, []);

  const dismiss = (id: string) => {
    globalToasts = globalToasts.filter((t) => t.id !== id);
    notify();
  };

  return (
    <div className="fixed bottom-4 right-4 z-[200] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="pointer-events-auto glass-strong rounded-xl p-4 border shadow-2xl flex items-start gap-3 min-w-[280px] max-w-[380px]"
            style={{
              borderColor: t.variant === "destructive" ? "rgba(244,63,94,0.3)" : "rgba(255,255,255,0.12)",
            }}
          >
            {t.variant === "destructive" ? (
              <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium text-sm">{t.title}</p>
              {t.description && (
                <p className="text-white/50 text-xs mt-0.5 leading-relaxed">{t.description}</p>
              )}
            </div>
            <button
              onClick={() => dismiss(t.id)}
              className="text-white/30 hover:text-white/60 transition-colors flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
