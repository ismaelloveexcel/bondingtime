import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import blueChar from "@/assets/generated_images/cute_blue_voxel_blocky_character_for_game.png";
import redChar from "@/assets/generated_images/cute_red_voxel_blocky_character_for_game.png";

interface PlayerSpriteProps {
  type: "p1" | "p2";
  isMoving: boolean;
  isEliminated: boolean;
  isBoosting?: boolean;
  className?: string;
}

export function PlayerSprite({ type, isMoving, isEliminated, isBoosting, className }: PlayerSpriteProps) {
  const src = type === "p1" ? blueChar : redChar;
  const alt = type === "p1" ? "Player 1" : "Player 2";

  return (
    <div className={cn("relative w-24 h-24", className)}>
      {isBoosting && !isEliminated && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1.2 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-12 bg-yellow-400/30 blur-md z-0"
        >
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-orange-500 rounded-full animate-ping" />
        </motion.div>
      )}

      <motion.img
        src={src}
        alt={alt}
        className={cn(
          "w-full h-full object-contain drop-shadow-xl pixelated relative z-10",
          isEliminated && "grayscale opacity-0",
        )}
        animate={
          isEliminated
            ? { rotate: 90, scale: 0 }
            : isMoving
              ? {
                  y: [0, -8, 0],
                  rotate: [0, -2, 2, 0],
                  scale: isBoosting ? 1.1 : 1,
                }
              : { y: 0, rotate: 0, scale: 1 }
        }
        transition={
          isEliminated
            ? { duration: 0.2 }
            : isMoving
              ? { repeat: Infinity, duration: isBoosting ? 0.15 : 0.3 }
              : { duration: 0.2 }
        }
      />

      {!isEliminated && (
        <div
          className={cn(
            "absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[10px] font-game text-white whitespace-nowrap border-2 z-20",
            type === "p1" ? "bg-cyan-600 border-cyan-800" : "bg-pink-600 border-pink-800",
          )}
        >
          {type === "p1" ? "P1" : "P2"}
        </div>
      )}
    </div>
  );
}
