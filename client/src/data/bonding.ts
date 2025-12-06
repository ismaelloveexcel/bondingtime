export const loungeSession = {
  film: "Solar Drift (Episode 6)",
  duration: "52 min",
  source: "Prime Video",
  syncQuality: 98,
  ambience: [
    { label: "Cozy Loft", temp: "Warm", lux: 230 },
    { label: "Aurora Mode", temp: "Cool", lux: 180 },
    { label: "Retro Neon", temp: "Vibrant", lux: 250 },
  ],
  queue: [
    { title: "Nebula Tales", duration: "38 min", mood: "Adventure" },
    { title: "Arcology Blues", duration: "24 min", mood: "Chill" },
    { title: "Midnight Markets", duration: "48 min", mood: "Feel Good" },
  ],
};

export const residences = [
  {
    owner: "Rae",
    style: "Industrial Loft",
    upgrades: ["Smart Projection Wall", "Sunken Reading Pit", "Analog Synth Corner"],
    energyScore: 86,
    comfortScore: 92,
  },
  {
    owner: "Milo",
    style: "Futurist Atrium",
    upgrades: ["Floating Display Grid", "Mini Racing Sim", "Retro Game Shelf"],
    energyScore: 74,
    comfortScore: 88,
  },
];

export const gardenBeds = [
  { id: "A1", specimen: "Blue Sage", status: "Thriving", hydration: 82, nutrients: 76, luminance: "Soft" },
  { id: "A2", specimen: "Obsidian Fern", status: "Needs Light", hydration: 65, nutrients: 71, luminance: "Low" },
  { id: "B1", specimen: "Amber Bonsai", status: "Ready to Prune", hydration: 91, nutrients: 85, luminance: "Balanced" },
  { id: "B2", specimen: "Glass Petals", status: "Propagation", hydration: 58, nutrients: 63, luminance: "Soft" },
  { id: "C1", specimen: "Lumen Moss", status: "Steady", hydration: 77, nutrients: 69, luminance: "Glow" },
  { id: "C2", specimen: "Polar Succulent", status: "Chilly", hydration: 44, nutrients: 80, luminance: "Cool" },
];

export const pets = [
  {
    name: "Quill",
    species: "Nebula Fox",
    status: "Playful",
    bond: 76,
    needs: {
      fuel: 64,
      play: 88,
      hygiene: 52,
    },
    modifiers: ["Prefers synthwave", "Loves rooftop runs"],
  },
  {
    name: "Nova",
    species: "Orbit Cat",
    status: "Content",
    bond: 82,
    needs: {
      fuel: 72,
      play: 54,
      hygiene: 90,
    },
    modifiers: ["Sleeps near projectors", "Collects holo-toys"],
  },
];

export const quests = [
  {
    id: "Q-772",
    title: "Cinema Ritual Prep",
    progress: 72,
    tasks: ["Build watchlist", "Infuse popcorn", "Sync ambience"],
    reward: "+120 bond pts",
  },
  {
    id: "Q-805",
    title: "Garden Swap Week",
    progress: 28,
    tasks: ["Trade cuttings", "Balance nutrients", "Photo log"],
    reward: "Amber planter skin",
  },
  {
    id: "Q-811",
    title: "Pet Playdate Circuit",
    progress: 56,
    tasks: ["Rhythm run", "Obstacle duet", "Shared cool-down"],
    reward: "Dual emote pack",
  },
];

export const memories = [
  {
    title: "First Midnight Double Feature",
    meta: "September 12",
    accent: "from-sky-500/40 via-indigo-500/40 to-emerald-500/40",
    note: "Finished Solar Drift arc + unlocked aurora lighting preset.",
  },
  {
    title: "Garden Swap Triumph",
    meta: "October 03",
    accent: "from-amber-500/40 via-rose-500/30 to-stone-900/60",
    note: "Rae's bonsai and Milo's moss scored 94 synergy.",
  },
  {
    title: "Quill's First Orbit",
    meta: "October 22",
    accent: "from-cyan-500/30 via-blue-500/20 to-slate-900/70",
    note: "Unlocked aero-glide animation in loft interior.",
  },
  {
    title: "Holiday Watch Marathon",
    meta: "December 01",
    accent: "from-slate-500/30 via-purple-500/30 to-zinc-900/70",
    note: "Six-episode streak + custom cocoa recipe recorded.",
  },
];
