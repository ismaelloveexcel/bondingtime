import { Link } from "wouter";
import { GlassPanel } from "@/components/common/GlassPanel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { loungeSession, residences, gardenBeds, pets } from "@/data/bonding";
import { MonitorPlay, Trees, PawPrint, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const activityCards = [
  {
    title: "Watch Lounge",
    href: "/lounge",
    meta: loungeSession.film,
    icon: MonitorPlay,
    accent: "from-slate-900/80 via-cyan-500/20 to-transparent",
  },
  {
    title: "Garden Duel",
    href: "/gardens",
    meta: `${gardenBeds[0].specimen} now blooming`,
    icon: Trees,
    accent: "from-emerald-500/40 via-lime-500/20 to-transparent",
  },
  {
    title: "Pet Lab",
    href: "/pets",
    meta: `${pets[0].name} unlocked aero run`,
    icon: PawPrint,
    accent: "from-purple-500/30 via-rose-500/30 to-transparent",
  },
];

export default function Home() {
  return (
    <div className="space-y-10">
      <GlassPanel className="relative overflow-hidden rounded-[32px] border border-white/5 bg-gradient-to-br from-[#0f1116] via-[#141923] to-[#0b0d12] px-8 py-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.4em] text-white/40">Bonding Schedule</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white lg:text-5xl">Tonight's cinematic ritual</h1>
            <p className="mt-4 max-w-2xl text-base text-white/70">
              A private hub for Rae & Milo: synchronized films, curated homes, competitive gardens, and sentient pets. Everything is
              tuned for cinematic calm rather than cartoon noise.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-4 text-right">
            <p className="text-xs font-mono uppercase tracking-[0.4em] text-white/50">Playback ETA</p>
            <p className="text-3xl font-bold text-white">08:45 PM</p>
            <p className="text-sm text-white/60">Solar Drift arc · 52 min</p>
          </div>
        </motion.div>
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
          <div className="absolute -right-10 top-1/3 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 h-40 w-40 rounded-full bg-amber-400/20 blur-3xl" />
        </div>
      </GlassPanel>

      <div className="grid gap-6 lg:grid-cols-3">
        {activityCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.title} href={card.href} className="no-underline">
              <GlassPanel className="relative flex h-full flex-col gap-4 rounded-3xl border-white/5 bg-[#0a0c11]/80 px-6 py-6 transition hover:border-white/15">
                <div className={cn("absolute inset-0 -z-10 rounded-3xl opacity-70 blur-xl bg-gradient-to-br", card.accent)} />
                <div className="flex items-center justify-between text-white/70">
                  <div className="flex items-center gap-3 text-sm uppercase tracking-[0.3em]">
                    <Icon className="h-4 w-4" />
                    <span>{card.title}</span>
                  </div>
                  <ArrowRight className="h-4 w-4" />
                </div>
                <p className="text-lg font-semibold text-white">{card.meta}</p>
                <p className="text-xs font-mono uppercase text-white/50">Tap to enter</p>
              </GlassPanel>
            </Link>
          );
        })}
      </div>

      <GlassPanel className="rounded-[32px] border-white/5 bg-[#08090d]/90 px-8 py-10">
        <SectionHeading title="Residences" meta="Curated loft presets" icon={<Sparkles className="h-4 w-4 text-white/60" />} />
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {residences.map((residence) => (
            <div key={residence.owner} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/50">{residence.owner}'s Loft</p>
                  <p className="text-2xl font-semibold text-white">{residence.style}</p>
                </div>
                <Link href="/residence" className="text-sm text-white/60 hover:text-white">
                  View
                </Link>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                {residence.upgrades.map((upgrade) => (
                  <li key={upgrade} className="flex items-center gap-2 text-white/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                    {upgrade}
                  </li>
                ))}
              </ul>
              <div className="mt-5 grid grid-cols-2 gap-4 text-center">
                <div className="rounded-2xl border border-white/10 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/50">Energy</p>
                  <p className="text-2xl font-semibold text-white">{residence.energyScore}%</p>
                </div>
                <div className="rounded-2xl border border-white/10 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/50">Comfort</p>
                  <p className="text-2xl font-semibold text-white">{residence.comfortScore}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassPanel>

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassPanel className="rounded-[32px] border-white/5 bg-[#090a0f]/90 px-6 py-8">
          <SectionHeading title="Garden telemetry" meta="Hydroponic duel" icon={<Trees className="h-4 w-4 text-white/60" />} />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {gardenBeds.slice(0, 4).map((bed) => (
              <div key={bed.id} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/40">Bed {bed.id}</p>
                <p className="text-lg font-semibold text-white">{bed.specimen}</p>
                <p className="text-sm text-white/60">{bed.status}</p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-white/60">
                  <div className="rounded-2xl border border-white/10 px-3 py-2">
                    Hydration
                    <span className="block text-base font-semibold text-white">{bed.hydration}%</span>
                  </div>
                  <div className="rounded-2xl border border-white/10 px-3 py-2">
                    Nutrients
                    <span className="block text-base font-semibold text-white">{bed.nutrients}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel className="rounded-[32px] border-white/5 bg-[#0b0d12]/90 px-6 py-8">
          <SectionHeading title="Pet telemetry" meta="Bonded companions" icon={<PawPrint className="h-4 w-4 text-white/60" />} />
          <div className="mt-6 grid gap-4">
            {pets.map((pet) => (
              <div key={pet.name} className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/40">{pet.species}</p>
                    <p className="text-xl font-semibold text-white">{pet.name}</p>
                  </div>
                  <p className="text-sm text-white/60">{pet.status}</p>
                </div>
                <div className="mt-4 flex gap-4 text-xs text-white/60">
                  {Object.entries(pet.needs).map(([key, value]) => (
                    <div key={key} className="flex-1 rounded-2xl border border-white/10 px-3 py-2">
                      {key}
                      <span className="block text-base font-semibold text-white">{value}%</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-white/50">
                  {pet.modifiers.map((mod) => (
                    <span key={mod} className="rounded-full border border-white/10 px-3 py-1">
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
