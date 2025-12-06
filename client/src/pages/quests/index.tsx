import { GlassPanel } from "@/components/common/GlassPanel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { quests } from "@/data/bonding";
import { ScrollText, Trophy, CalendarDays } from "lucide-react";

export default function QuestsPage() {
  return (
    <div className="space-y-10">
      <GlassPanel className="rounded-[36px] border-white/5 bg-[#07080d] px-8 py-10">
        <SectionHeading title="Bonding quests" meta="Weekly arc" icon={<ScrollText className="h-4 w-4 text-white/60" />} />
        <p className="mt-4 max-w-3xl text-sm text-white/60">
          Each quest mixes digital rituals with real moments—set ambient scenes, prep signature drinks, trade plant cuttings. Completing a chain drops exclusive décor and memory tokens.
        </p>
      </GlassPanel>

      <div className="grid gap-8 lg:grid-cols-3">
        {quests.map((quest) => (
          <GlassPanel key={quest.id} className="rounded-[30px] border-white/5 bg-[#0a0c12]/90 px-5 py-6">
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/40">{quest.id}</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{quest.title}</h2>
            <div className="mt-4 text-sm text-white/60">
              <p>{quest.reward}</p>
            </div>
            <div className="mt-4 space-y-2 text-sm text-white/60">
              {quest.tasks.map((task) => (
                <div key={task} className="rounded-3xl border border-white/10 px-4 py-3">
                  {task}
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.3em] text-white/50">Progress</span>
              <span className="text-xl font-semibold text-white">{quest.progress}%</span>
            </div>
          </GlassPanel>
        ))}
      </div>

      <GlassPanel className="rounded-[32px] border-white/5 bg-[#080a11]/90 px-6 py-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/50">Seasonal anchor</p>
            <h3 className="text-3xl font-semibold text-white">Holiday watch marathon</h3>
            <p className="text-sm text-white/60">6-episode streak unlocks aurora seating fabric + cocoa recipe memory.</p>
          </div>
          <div className="flex gap-4">
            <button className="rounded-3xl border border-white/10 px-4 py-3 text-sm text-white/70">
              <CalendarDays className="mr-2 inline h-4 w-4" /> Schedule
            </button>
            <button className="rounded-3xl border border-white/10 px-4 py-3 text-sm text-white/70">
              <Trophy className="mr-2 inline h-4 w-4" /> View rewards
            </button>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
