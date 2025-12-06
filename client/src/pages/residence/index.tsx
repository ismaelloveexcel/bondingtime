import { GlassPanel } from "@/components/common/GlassPanel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { residences } from "@/data/bonding";
import { Button } from "@/components/ui/button";
import { Sparkles, Lamp, PenSquare } from "lucide-react";

export default function ResidencePage() {
  return (
    <div className="space-y-10">
      <GlassPanel className="rounded-[36px] border-white/5 bg-[#06070b] px-8 py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.4em] text-white/50">Loft presets</p>
            <h1 className="text-4xl font-semibold text-white">Parallel homes with shared soul</h1>
            <p className="mt-3 max-w-2xl text-sm text-white/60">
              Each loft keeps the same tone—cozy cinema lighting, high-end materials—but still channels unique personality. Use bonding points to unlock new panels, fabrics, and projection moods.
            </p>
          </div>
          <Button className="rounded-2xl bg-white/20 px-6 py-3 text-sm font-semibold text-white">Open builder</Button>
        </div>
      </GlassPanel>

      <div className="grid gap-8 lg:grid-cols-2">
        {residences.map((residence) => (
          <GlassPanel key={residence.owner} className="rounded-[32px] border-white/5 bg-[#090a11]/90 px-6 py-8">
            <SectionHeading title={`${residence.owner}'s loft`} meta={residence.style} icon={<Sparkles className="h-4 w-4 text-white/60" />} />
            <div className="mt-6 space-y-4 text-sm text-white/70">
              {residence.upgrades.map((upgrade) => (
                <div key={upgrade} className="rounded-3xl border border-white/10 px-4 py-3">
                  {upgrade}
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 text-center">
              <div className="rounded-3xl border border-white/10 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">Energy</p>
                <p className="text-3xl font-semibold text-white">{residence.energyScore}%</p>
              </div>
              <div className="rounded-3xl border border-white/10 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">Comfort</p>
                <p className="text-3xl font-semibold text-white">{residence.comfortScore}%</p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 text-sm text-white/60">
              <button className="flex items-center justify-between rounded-3xl border border-white/10 px-4 py-3">
                <span>Lighting blend</span>
                <Lamp className="h-4 w-4" />
              </button>
              <button className="flex items-center justify-between rounded-3xl border border-white/10 px-4 py-3">
                <span>Blueprint notes</span>
                <PenSquare className="h-4 w-4" />
              </button>
            </div>
          </GlassPanel>
        ))}
      </div>
    </div>
  );
}
