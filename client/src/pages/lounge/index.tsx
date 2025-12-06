import { GlassPanel } from "@/components/common/GlassPanel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { loungeSession } from "@/data/bonding";
import { RadialMeter } from "@/components/ui/radial-meter";
import { MonitorPlay, Waves, Lightbulb } from "lucide-react";

export default function LoungePage() {
  return (
    <div className="space-y-10">
      <GlassPanel className="rounded-[36px] border-white/5 bg-[#06070b] px-8 py-10">
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(88,120,255,0.25),_transparent_55%)] p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-transparent to-black/70" />
            <div className="relative flex h-full flex-col justify-between">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.4em] text-white/50">Current Session</p>
                <h1 className="mt-3 text-4xl font-semibold text-white">{loungeSession.film}</h1>
                <p className="text-sm text-white/60">{loungeSession.duration} · {loungeSession.source}</p>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/50">Sync Quality</p>
                  <p className="text-5xl font-semibold text-white">{loungeSession.syncQuality}%</p>
                </div>
                <button className="rounded-2xl border border-white/10 bg-white/20 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40">
                  Resume Session
                </button>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-white/5 px-5 py-4">
              <SectionHeading title="Ambience" meta="Lighting + scent" icon={<Lightbulb className="h-4 w-4 text-white/60" />} />
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                {loungeSession.ambience.map((preset) => (
                  <li key={preset.label} className="flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3">
                    <div>
                      <p className="font-semibold text-white">{preset.label}</p>
                      <p className="text-xs text-white/60">{preset.temp} · {preset.lux} lux</p>
                    </div>
                    <button className="text-xs uppercase tracking-[0.3em] text-white/60 hover:text-white">Set</button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 px-5 py-4">
              <SectionHeading title="Quick Actions" icon={<MonitorPlay className="h-4 w-4 text-white/60" />} />
              <div className="mt-4 grid gap-3 text-sm text-white/70">
                <button className="rounded-2xl border border-white/10 px-4 py-3 text-left hover:border-white/30">Sync popcorn brew</button>
                <button className="rounded-2xl border border-white/10 px-4 py-3 text-left hover:border-white/30">Invite to side chat</button>
                <button className="rounded-2xl border border-white/10 px-4 py-3 text-left hover:border-white/30">Capture memory tile</button>
              </div>
            </div>
          </div>
        </div>
      </GlassPanel>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <GlassPanel className="rounded-[32px] border-white/5 bg-[#07090e]/90 px-6 py-8">
          <SectionHeading title="Sync diagnostics" meta="Live sensors" icon={<Waves className="h-4 w-4 text-white/60" />} />
          <div className="mt-6 flex flex-wrap gap-6">
            <RadialMeter value={98} label="Latency" />
            <RadialMeter value={94} label="Color Match" tone="#f3b24c" />
            <RadialMeter value={91} label="Mood Sync" tone="#7f87ff" />
          </div>
          <div className="mt-8 grid gap-4 text-sm text-white/60">
            <div className="flex items-center justify-between rounded-3xl border border-white/10 px-4 py-3">
              <span>Audio drift</span>
              <span className="text-white">0.14s</span>
            </div>
            <div className="flex items-center justify-between rounded-3xl border border-white/10 px-4 py-3">
              <span>Packet loss</span>
              <span className="text-white">0.3%</span>
            </div>
            <div className="flex items-center justify-between rounded-3xl border border-white/10 px-4 py-3">
              <span>Ambient loop</span>
              <span className="text-white">Cozy Loft</span>
            </div>
          </div>
        </GlassPanel>

        <GlassPanel className="rounded-[32px] border-white/5 bg-[#080a11]/90 px-6 py-8">
          <SectionHeading title="Queue" meta="Next up" icon={<MonitorPlay className="h-4 w-4 text-white/60" />} />
          <div className="mt-6 space-y-4">
            {loungeSession.queue.map((entry) => (
              <div key={entry.title} className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3">
                <p className="text-sm font-semibold text-white">{entry.title}</p>
                <p className="text-xs text-white/60">{entry.duration} · {entry.mood}</p>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
