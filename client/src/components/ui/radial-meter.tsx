interface RadialMeterProps {
  value: number;
  label: string;
  size?: number;
  tone?: string;
}

export function RadialMeter({ value, label, size = 120, tone = "#2acbcb" }: RadialMeterProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="relative flex items-center justify-center"
        style={{
          width: size,
          height: size,
          background: `conic-gradient(${tone} ${clamped * 3.6}deg, rgba(255,255,255,0.08) ${clamped * 3.6}deg)`,
          borderRadius: "50%",
          padding: "3px",
        }}
      >
        <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-black/60">
          <span className="text-3xl font-bold tracking-tight text-white">{clamped}%</span>
          <span className="text-[11px] font-mono uppercase text-white/50">{label}</span>
        </div>
      </div>
    </div>
  );
}
