import { GlassPanel } from "@/components/common/GlassPanel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { gardenBeds } from "@/data/bonding";
import { Trees, Droplet, Sun } from "lucide-react";

export default function GardenPage() {
  return (
    <div className="space-y-10">
      <GlassPanel className="rounded-[36px] border-white/5 bg-[#05060a] px-8 py-10">
        <SectionHeading title="Hydroponic duel" meta="Live telemetry" icon={<Trees className="h-4 w-4 text-white/60" />} />
        <p className="mt-4 max-w-3xl text-sm text-white/60">
          Shared greenhouse orbiting the hub. Beds respond to real-world care windows, but the interface lets you set lighting curves and nutrient recipes. Highest vitality at week's end earns custom materials.
        </p>
      </GlassPanel>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {gardenBeds.map((bed) => (
          <GlassPanel key={bed.id} className="rounded-[28px] border-white/5 bg-[#080a10]/90 px-5 py-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/40">Bed {bed.id}</p>
              <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-white/60">{bed.status}</span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-white">{bed.specimen}</h2>
            <div className="mt-5 grid grid-cols-2 gap-3 text-center text-xs text-white/60">
              <div className="rounded-2xl border border-white/10 px-3 py-3">
                <Droplet className="mx-auto mb-2 h-4 w-4" />
                Hydration
                <span className="block text-xl font-semibold text-white">{bed.hydration}%</span>
              </div>
              <div className="rounded-2xl border border-white/10 px-3 py-3">
                <Trees className="mx-auto mb-2 h-4 w-4" />
                Nutrients
                <span className="block text-xl font-semibold text-white">{bed.nutrients}%</span>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-white/10 px-4 py-3 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <Sun className="h-4 w-4" />
                {bed.luminance} light window scheduled
              </div>
            </div>
          </GlassPanel>
        ))}
      </div>
    </div>
  );
}
