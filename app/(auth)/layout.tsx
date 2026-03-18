import Link from "next/link";
import { Target } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex flex-1 flex-col relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-950 via-[hsl(224,71%,6%)] to-indigo-950" />
          <div
            className="absolute inset-0 grid-lines opacity-30"
          />
          {/* Animated orbs */}
          <div
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full animate-pulse-glow"
            style={{
              background: "radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="relative z-10 flex flex-col h-full p-12">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
              <Target className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-white text-xl tracking-tight">TaskFlow Pro</span>
          </Link>

          <div className="flex-1 flex flex-col items-start justify-center">
            <div className="max-w-sm">
              <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
                Your tasks,
                <br />
                <span className="gradient-text">intelligently organized</span>
              </h1>
              <p className="text-white/50 text-lg leading-relaxed mb-8">
                Join thousands of teams shipping faster with AI-powered task management.
              </p>

              {/* Feature list */}
              <div className="space-y-4">
                {[
                  "AI-powered task breakdown and scheduling",
                  "Real-time collaboration with your team",
                  "Deep analytics and productivity insights",
                  "Command palette for instant actions",
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center flex-shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                    </div>
                    <span className="text-white/60 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom testimonial */}
          <div className="glass rounded-2xl p-4 max-w-sm">
            <div className="flex gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-amber-400 text-sm">★</span>
              ))}
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-3">
              "TaskFlow Pro is the productivity tool I didn't know I needed. The AI features are a game-changer."
            </p>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                JK
              </div>
              <div>
                <div className="text-white text-xs font-medium">Jessica Kim</div>
                <div className="text-white/30 text-xs">Product Lead at Stripe</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-3 mb-10">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
              <Target className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white text-lg">TaskFlow Pro</span>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
