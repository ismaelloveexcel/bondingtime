import { GlassPanel } from "@/components/common/GlassPanel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { memories } from "@/data/bonding";
import { Image as ImageIcon, Camera } from "lucide-react";

export default function MemoriesPage() {
  return (
    <div className="space-y-10">
      <GlassPanel className="rounded-[36px] border-white/5 bg-[#06070b] px-8 py-10">
        <SectionHeading title="Memory wall" meta="Curated keepsakes" icon={<ImageIcon className="h-4 w-4 text-white/60" />} />
        <p className="mt-4 max-w-3xl text-sm text-white/60">
          Screenshots, chat gems, custom recipes—everything lands in this holographic wall so future sessions can relive the vibe instantly.
        </p>
      </GlassPanel>

      <div className="grid gap-6 md:grid-cols-2">
        {memories.map((memory) => (
          <GlassPanel key={memory.title} className="relative overflow-hidden rounded-[30px] border-white/5 px-6 py-6">
            <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${memory.accent}`} />
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/60">{memory.meta}</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{memory.title}</h2>
            <p className="mt-3 text-sm text-white/70">{memory.note}</p>
          </GlassPanel>
        ))}
      </div>

      <GlassPanel className="rounded-[32px] border-dashed border-white/20 px-6 py-8 text-center">
        <Camera className="mx-auto h-8 w-8 text-white/50" />
        <p className="mt-2 text-sm text-white/60">Capture the next moment to pin another tile.</p>
      </GlassPanel>
    </div>
  );
}
