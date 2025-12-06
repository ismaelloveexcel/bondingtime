import { GlassPanel } from "@/components/common/GlassPanel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { pets } from "@/data/bonding";
import { RadialMeter } from "@/components/ui/radial-meter";
import { PawPrint, Activity, ShowerHead } from "lucide-react";

export default function PetsPage() {
  return (
    <div className="space-y-10">
      <GlassPanel className="rounded-[36px] border-white/5 bg-[#05060a] px-8 py-10">
        <SectionHeading title="Companion lab" meta="Adaptive tamagotchi" icon={<PawPrint className="h-4 w-4 text-white/60" />} />
        <p className="mt-4 max-w-3xl text-sm text-white/60">
          Pets track real needs, not cartoon meters: nutrient fuel, kinetic play, sonic hygiene. Failing a need dims their emissive trims; meeting goals unlocks duo emotes.
        </p>
      </GlassPanel>

      <div className="grid gap-8 lg:grid-cols-2">
        {pets.map((pet) => (
          <GlassPanel key={pet.name} className="rounded-[32px] border-white/5 bg-[#090a11]/90 px-6 py-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/40">{pet.species}</p>
                <h2 className="text-3xl font-semibold text-white">{pet.name}</h2>
                <p className="text-sm text-white/60">{pet.status}</p>
              </div>
              <RadialMeter value={pet.bond} label="Bond" tone="#f5b64a" />
            </div>
            <div className="mt-6 grid gap-4 text-sm text-white/60">
              {Object.entries(pet.needs).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between rounded-3xl border border-white/10 px-4 py-3">
                  <span className="capitalize">{key}</span>
                  <span className="text-white">{value}%</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3 text-xs text-white/50">
              {pet.modifiers.map((mod) => (
                <span key={mod} className="rounded-full border border-white/10 px-3 py-1">
                  {mod}
                </span>
              ))}
            </div>
            <div className="mt-6 grid gap-3 text-sm text-white/60">
              <button className="flex items-center justify-between rounded-3xl border border-white/10 px-4 py-3">
                <span>Run kinetic course</span>
                <Activity className="h-4 w-4" />
              </button>
              <button className="flex items-center justify-between rounded-3xl border border-white/10 px-4 py-3">
                <span>Holo bath</span>
                <ShowerHead className="h-4 w-4" />
              </button>
            </div>
          </GlassPanel>
        ))}
      </div>
    </div>
  );
}
