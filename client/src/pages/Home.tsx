import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Play, Users, ShieldAlert } from "lucide-react";
import blueChar from "@/assets/generated_images/cute_blue_voxel_blocky_character_for_game.png";
import redChar from "@/assets/generated_images/cute_red_voxel_blocky_character_for_game.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 bg-grid-pattern flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-900/20 to-purple-900/20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Title Section */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12 z-10"
      >
        <div className="inline-block px-4 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/50 text-yellow-400 font-mono text-sm mb-4">
          NEW: 2 PLAYER SURVIVAL MODE
        </div>
        <h1 className="text-6xl md:text-7xl font-game text-white mb-4 drop-shadow-[0_4px_0_#000]">
          BLOCKY
          <br />
          <span className="text-cyan-400">RUSH</span>
        </h1>
        <p className="text-xl text-zinc-400 font-display max-w-lg mx-auto">
          Survive the Red Light. Don't Move when the Boss looks!
        </p>
      </motion.div>

      {/* Character Showcase */}
      <div className="flex gap-8 mb-16 z-10">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-cyan-500/20 rounded-full blur-xl group-hover:bg-cyan-500/40 transition-all" />
          <img src={blueChar} alt="P1" className="w-32 h-32 md:w-40 md:h-40 object-contain drop-shadow-2xl" />
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-cyan-900/80 px-3 py-1 rounded text-cyan-200 font-game text-xs border border-cyan-500/50">
            PLAYER 1
          </div>
        </motion.div>

        <div className="flex flex-col justify-center items-center">
          <span className="font-game text-2xl text-white/20">VS</span>
        </div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut", delay: 0.5 }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-pink-500/20 rounded-full blur-xl group-hover:bg-pink-500/40 transition-all" />
          <img src={redChar} alt="P2" className="w-32 h-32 md:w-40 md:h-40 object-contain drop-shadow-2xl" />
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-pink-900/80 px-3 py-1 rounded text-pink-200 font-game text-xs border border-pink-500/50">
            PLAYER 2
          </div>
        </motion.div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-4 z-10 w-full max-w-md">
        <Link href="/game">
          <Button className="w-full h-16 text-xl voxel-btn-primary flex items-center justify-center gap-3 group">
            <Play className="w-6 h-6 fill-current group-hover:scale-110 transition-transform" />
            START GAME
          </Button>
        </Link>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-zinc-900/50 p-4 rounded-xl border border-white/10 flex flex-col items-center text-center">
            <Users className="w-6 h-6 text-cyan-400 mb-2" />
            <span className="text-zinc-400 text-xs font-mono uppercase">Co-op Mode</span>
            <span className="text-white font-display text-sm">Play Together</span>
          </div>
          <div className="bg-zinc-900/50 p-4 rounded-xl border border-white/10 flex flex-col items-center text-center">
            <ShieldAlert className="w-6 h-6 text-red-400 mb-2" />
            <span className="text-zinc-400 text-xs font-mono uppercase">Danger</span>
            <span className="text-white font-display text-sm">Watch the Boss</span>
          </div>
        </div>
      </div>

      {/* Footer Instructions */}
      <div className="absolute bottom-8 text-center z-10 opacity-50">
        <p className="font-mono text-xs text-white">Controls: P1 [SPACE] • P2 [ENTER]</p>
      </div>
    </div>
  );
}
