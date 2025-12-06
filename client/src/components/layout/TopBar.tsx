import { useSessionStore } from "@/store/session";
import { cn } from "@/lib/utils";
import type { AmbientMode } from "@/store/session";
import { motion } from "framer-motion";

const modes: { label: string; value: AmbientMode; tone: string }[] = [
  { label: "Cozy", value: "cozy", tone: "from-amber-500/50 via-rose-500/20 to-transparent" },
  { label: "Adventure", value: "adventure", tone: "from-cyan-500/40 via-blue-500/40 to-transparent" },
  { label: "Retro", value: "retro", tone: "from-purple-500/40 via-pink-500/40 to-transparent" },
];

export function TopBar() {
  const ambientMode = useSessionStore((state) => state.ambientMode);
  const bondPoints = useSessionStore((state) => state.bondPoints);
  const nextSession = useSessionStore((state) => state.nextSession);
  const setAmbientMode = useSessionStore((state) => state.setAmbientMode);

  return (
    <header className="flex flex-col gap-4 border-b border-white/5 bg-black/40 px-4 py-4 backdrop-blur lg:flex-row lg:items-center lg:justify-between lg:px-8">
      <div>
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/50">Next Sync</p>
        <p className="text-lg font-semibold text-white">{nextSession}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {modes.map((mode) => (
          <button
            key={mode.value}
            onClick={() => setAmbientMode(mode.value)}
            className={cn(
              "relative overflow-hidden rounded-2xl border px-4 py-2 text-sm font-medium transition",
              ambientMode === mode.value
                ? "border-white/30 text-white"
                : "border-white/10 text-white/60 hover:border-white/20 hover:text-white",
            )}
          >
            {ambientMode === mode.value && (
              <motion.span
                layoutId="ambient-pill"
                className={cn("absolute inset-0 -z-10 rounded-2xl opacity-80", `bg-gradient-to-br ${mode.tone}`)}
              />
            )}
            {mode.label}
          </button>
        ))}
      </div>
      <div className="rounded-2xl border border-white/10 px-5 py-3 text-right">
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/50">Bond Points</p>
        <p className="text-2xl font-semibold text-white">{bondPoints.toLocaleString()}</p>
      </div>
    </header>
  );
}
