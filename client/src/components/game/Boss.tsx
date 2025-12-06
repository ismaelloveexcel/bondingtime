import { motion } from "framer-motion";
import bossImg from "@/assets/generated_images/voxel_robot_boss_character.png";

interface BossProps {
  state: "green" | "yellow" | "red";
}

export function Boss({ state }: BossProps) {
  const isWatching = state === "red";
  const isWarning = state === "yellow";

  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      {isWatching && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          exit={{ opacity: 0 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-500/20 rounded-full blur-3xl z-0 pointer-events-none"
        />
      )}

      <motion.div
        animate={{
          scale: isWatching ? 1.1 : isWarning ? 1.05 : 1,
          rotateY: isWatching ? 0 : isWarning ? 90 : 180,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="relative z-10"
      >
        <img src={bossImg} alt="Boss Robot" className="w-full h-full object-contain drop-shadow-2xl" />

        <motion.div
          animate={{
            opacity: isWatching || isWarning ? 1 : 0,
            backgroundColor: isWarning ? "#fbbf24" : "#ef4444",
            boxShadow: isWarning ? "0 0 20px #fbbf24" : "0 0 20px #ff0000",
          }}
          className="absolute top-[35%] left-[30%] w-[15%] h-[10%] rounded-full blur-md transition-colors duration-200"
        />
        <motion.div
          animate={{
            opacity: isWatching || isWarning ? 1 : 0,
            backgroundColor: isWarning ? "#fbbf24" : "#ef4444",
            boxShadow: isWarning ? "0 0 20px #fbbf24" : "0 0 20px #ff0000",
          }}
          className="absolute top-[35%] right-[30%] w-[15%] h-[10%] rounded-full blur-md transition-colors duration-200"
        />
      </motion.div>
    </div>
  );
}
