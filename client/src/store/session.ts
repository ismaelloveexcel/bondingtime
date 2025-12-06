import { create } from "zustand";

export type AmbientMode = "cozy" | "adventure" | "retro";

interface SessionState {
  ambientMode: AmbientMode;
  bondPoints: number;
  nextSession: string;
  setAmbientMode: (mode: AmbientMode) => void;
  addBondPoints: (value: number) => void;
  scheduleSession: (timestamp: string) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  ambientMode: "cozy",
  bondPoints: 1280,
  nextSession: "Tonight 8:45 PM",
  setAmbientMode: (mode) => set({ ambientMode: mode }),
  addBondPoints: (value) => set((state) => ({ bondPoints: state.bondPoints + value })),
  scheduleSession: (timestamp) => set({ nextSession: timestamp }),
}));
