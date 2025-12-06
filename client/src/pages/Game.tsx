import { useState, useEffect, useRef, type Dispatch, type SetStateAction } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { AlertTriangle, Trophy, RefreshCw, Flame } from "lucide-react";

import { cn } from "@/lib/utils";
import { PlayerSprite } from "@/components/game/PlayerSprite";
import { Boss } from "@/components/game/Boss";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const WIN_DISTANCE = 100;
const BASE_SPEED = 0.5;
const BOOST_SPEED = 1.2;
const MAX_STAMINA = 100;
const STAMINA_DRAIN = 2;
const STAMINA_REGEN = 0.5;

export default function Game() {
  const [, setLocation] = useLocation();

  const [gameState, setGameState] = useState<"countdown" | "playing" | "gameover" | "victory">("countdown");
  const [countdown, setCountdown] = useState(3);

  const [lightState, setLightState] = useState<"green" | "yellow" | "red">("red");
  const [nextSwitchTime, setNextSwitchTime] = useState(0);

  const [p1Pos, setP1Pos] = useState(0);
  const [p2Pos, setP2Pos] = useState(0);
  const [p1Stamina, setP1Stamina] = useState(MAX_STAMINA);
  const [p2Stamina, setP2Stamina] = useState(MAX_STAMINA);
  const [p1Eliminated, setP1Eliminated] = useState(false);
  const [p2Eliminated, setP2Eliminated] = useState(false);

  const keysPressed = useRef<Record<string, boolean>>({});

  const triggerExplosion = (xRatio: number) => {
    const count = 40;
    const defaults = { origin: { y: 0.7, x: xRatio } };

    const fire = (particleRatio: number, opts: confetti.Options) => {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
        shapes: ["square"],
        colors: ["#ef4444", "#f59e0b", "#000000", "#ffffff"],
      });
    };

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  useEffect(() => {
    if (gameState !== "playing") {
      return;
    }

    let animationFrameId: number | undefined;

    const loop = (time: number) => {
      if (time > nextSwitchTime) {
        if (lightState === "green") {
          setLightState("yellow");
          setNextSwitchTime(time + 1500);
        } else if (lightState === "yellow") {
          setLightState("red");
          setNextSwitchTime(time + (2000 + Math.random() * 2000));
        } else {
          setLightState("green");
          setNextSwitchTime(time + (2000 + Math.random() * 3000));
        }
      }

      const handlePlayer = (
        movingKey: string,
        boostKey: string,
        eliminated: boolean,
        setPos: Dispatch<SetStateAction<number>>,
        stamina: number,
        setStamina: Dispatch<SetStateAction<number>>,
        setEliminated: Dispatch<SetStateAction<boolean>>,
        trackX: number,
      ) => {
        if (eliminated) return;

        const isMoving = keysPressed.current[movingKey];
        const isBoosting = keysPressed.current[boostKey] && stamina > 0;

        if (!isBoosting && stamina < MAX_STAMINA) {
          setStamina((prev) => Math.min(prev + STAMINA_REGEN, MAX_STAMINA));
        }

        if (isMoving) {
          if (lightState === "red") {
            setEliminated(true);
            triggerExplosion(trackX);
          } else {
            let speed = BASE_SPEED;
            if (isBoosting) {
              speed = BOOST_SPEED;
              setStamina((prev) => Math.max(prev - STAMINA_DRAIN, 0));
            }
            setPos((prev) => Math.min(prev + speed, WIN_DISTANCE));
          }
        }
      };

      handlePlayer("Space", "Shift", p1Eliminated, setP1Pos, p1Stamina, setP1Stamina, setP1Eliminated, 0.3);
      handlePlayer("Enter", "ShiftRight", p2Eliminated, setP2Pos, p2Stamina, setP2Stamina, setP2Eliminated, 0.7);

      if (p1Pos >= WIN_DISTANCE || p2Pos >= WIN_DISTANCE) {
        setGameState("victory");
        confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
      } else if (p1Eliminated && p2Eliminated) {
        setGameState("gameover");
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    if (lightState === "red" && nextSwitchTime === 0) {
      setLightState("green");
      setNextSwitchTime(performance.now() + 2000);
    }

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [gameState, lightState, nextSwitchTime, p1Eliminated, p2Eliminated, p1Pos, p2Pos, p1Stamina, p2Stamina]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (["Space", "Enter", "ShiftLeft", "ShiftRight"].includes(event.code)) {
        const key = event.code === "ShiftLeft" ? "Shift" : event.code;
        keysPressed.current[key] = true;
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (["Space", "Enter", "ShiftLeft", "ShiftRight"].includes(event.code)) {
        const key = event.code === "ShiftLeft" ? "Shift" : event.code;
        keysPressed.current[key] = false;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useEffect(() => {
    if (gameState === "countdown" && countdown > 0) {
      const timer = setTimeout(() => setCountdown((value) => value - 1), 1000);
      return () => clearTimeout(timer);
    }

    if (gameState === "countdown" && countdown === 0) {
      setGameState("playing");
      setLightState("green");
      setNextSwitchTime(performance.now() + 3000);
    }
  }, [gameState, countdown]);

  return (
    <div className="min-h-screen bg-zinc-900 bg-grid-pattern relative overflow-hidden flex flex-col items-center justify-between py-8 select-none">
      <div className="w-full max-w-4xl px-4 flex justify-between items-start z-20">
        <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => setLocation("/" )}>
          ← Exit
        </Button>
        <div className="flex flex-col items-center">
          <h1 className="font-game text-2xl text-yellow-400 drop-shadow-lg tracking-widest">
            {gameState === "playing"
              ? lightState === "green"
                ? "RUN!"
                : lightState === "yellow"
                  ? "WATCH OUT!"
                  : "STOP!"
              : gameState === "countdown"
                ? "GET READY"
                : "GAME OVER"}
          </h1>
          <div
            className={cn(
              "w-48 h-4 mt-2 rounded-full transition-all duration-300 border-2 border-black/50",
              lightState === "green"
                ? "bg-green-500 shadow-[0_0_30px_#22c55e]"
                : lightState === "yellow"
                  ? "bg-yellow-400 shadow-[0_0_30px_#facc15]"
                  : "bg-red-500 shadow-[0_0_40px_#ef4444]",
            )}
          />
        </div>
        <div className="w-[80px]" />
      </div>

      <div className="flex-1 w-full max-w-5xl relative flex flex-col items-center justify-center perspective-[1000px]">
        <div className="mb-12 scale-150 z-10">
          <Boss state={lightState} />
        </div>

        <div className="w-full grid grid-cols-2 gap-8 px-8 md:px-20 relative transform-style-3d rotate-x-12">
          <div className="relative h-[400px] bg-zinc-800/50 rounded-2xl border-2 border-cyan-900/50 flex flex-col justify-end p-4 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/20 to-transparent pointer-events-none" />
            <div className="absolute top-8 left-0 right-0 h-4 bg-yellow-400/20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmYiLz48cmVjdCB4PSI0IiB5PSI0IiB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIi8+PC9zdmc+')] opacity-50" />
            <motion.div className="absolute left-1/2 -translate-x-1/2 z-20" style={{ bottom: `${p1Pos}%` }}>
              <PlayerSprite
                type="p1"
                isMoving={Boolean(keysPressed.current.Space)}
                isBoosting={Boolean(keysPressed.current.Shift) && p1Stamina > 0}
                isEliminated={p1Eliminated}
              />
            </motion.div>
          </div>

          <div className="relative h-[400px] bg-zinc-800/50 rounded-2xl border-2 border-pink-900/50 flex flex-col justify-end p-4 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-pink-900/20 to-transparent pointer-events-none" />
            <div className="absolute top-8 left-0 right-0 h-4 bg-yellow-400/20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmYiLz48cmVjdCB4PSI0IiB5PSI0IiB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIi8+PC9zdmc+')] opacity-50" />
            <motion.div className="absolute left-1/2 -translate-x-1/2 z-20" style={{ bottom: `${p2Pos}%` }}>
              <PlayerSprite
                type="p2"
                isMoving={Boolean(keysPressed.current.Enter)}
                isBoosting={Boolean(keysPressed.current.ShiftRight) && p2Stamina > 0}
                isEliminated={p2Eliminated}
              />
            </motion.div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-4xl px-4 pb-8 grid grid-cols-1 md:grid-cols-2 gap-8 z-20">
        <Card className={cn("p-6 border-b-4 transition-colors relative overflow-hidden", p1Eliminated ? "bg-red-950/50 border-red-800" : "bg-cyan-950/50 border-cyan-800") }>
          <div className="flex justify-between items-center mb-2 relative z-10">
            <span className="font-game text-cyan-400">PLAYER 1</span>
            <span className="font-mono text-xs text-white/50">{Math.floor(p1Pos)}%</span>
          </div>
          <div className="mb-4 relative z-10">
            <div className="flex justify-between text-[10px] text-cyan-300 mb-1 font-bold uppercase">
              <span>Boost Fuel</span>
              <Flame className="w-3 h-3" />
            </div>
            <Progress value={p1Stamina} className="h-2 bg-cyan-900" indicatorClassName="bg-cyan-400" />
          </div>
          <div className="flex gap-2 relative z-10">
            <div className="flex-1 text-center py-3 bg-black/20 rounded-lg border border-white/5">
              <kbd className="px-2 py-1 bg-white/10 rounded text-white text-sm font-bold">SPACE</kbd>
              <span className="text-[10px] text-white/50 block mt-1">RUN</span>
            </div>
            <div className="flex-1 text-center py-3 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
              <kbd className="px-2 py-1 bg-cyan-500/20 rounded text-cyan-300 text-sm font-bold">SHIFT</kbd>
              <span className="text-[10px] text-cyan-300/50 block mt-1">BOOST</span>
            </div>
          </div>
          {p1Eliminated && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-[2px] z-20">
              <span className="text-red-500 font-game text-xl animate-pulse">ELIMINATED</span>
            </div>
          )}
        </Card>

        <Card className={cn("p-6 border-b-4 transition-colors relative overflow-hidden", p2Eliminated ? "bg-red-950/50 border-red-800" : "bg-pink-950/50 border-pink-800") }>
          <div className="flex justify-between items-center mb-2 relative z-10">
            <span className="font-game text-pink-400">PLAYER 2</span>
            <span className="font-mono text-xs text-white/50">{Math.floor(p2Pos)}%</span>
          </div>
          <div className="mb-4 relative z-10">
            <div className="flex justify-between text-[10px] text-pink-300 mb-1 font-bold uppercase">
              <span>Boost Fuel</span>
              <Flame className="w-3 h-3" />
            </div>
            <Progress value={p2Stamina} className="h-2 bg-pink-900" indicatorClassName="bg-pink-400" />
          </div>
          <div className="flex gap-2 relative z-10">
            <div className="flex-1 text-center py-3 bg-black/20 rounded-lg border border-white/5">
              <kbd className="px-2 py-1 bg-white/10 rounded text-white text-sm font-bold">ENTER</kbd>
              <span className="text-[10px] text-white/50 block mt-1">RUN</span>
            </div>
            <div className="flex-1 text-center py-3 bg-pink-500/10 rounded-lg border border-pink-500/20">
              <kbd className="px-2 py-1 bg-pink-500/20 rounded text-pink-300 text-sm font-bold">R-SHIFT</kbd>
              <span className="text-[10px] text-pink-300/50 block mt-1">BOOST</span>
            </div>
          </div>
          {p2Eliminated && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-[2px] z-20">
              <span className="text-red-500 font-game text-xl animate-pulse">ELIMINATED</span>
            </div>
          )}
        </Card>
      </div>

      <AnimatePresence>
        {gameState === "countdown" && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-black/80 z-50 backdrop-blur-sm"
          >
            <h1 className="text-9xl font-game text-white glitch-text">{countdown > 0 ? countdown : "GO!"}</h1>
          </motion.div>
        )}

        {(gameState === "victory" || gameState === "gameover") && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center bg-black/90 z-50 backdrop-blur-md"
          >
            <Card className="w-full max-w-md bg-zinc-900 border-zinc-800 p-8 text-center voxel-card">
              <div className="flex justify-center mb-6">
                {gameState === "victory" ? (
                  <Trophy className="w-20 h-20 text-yellow-400 animate-bounce" />
                ) : (
                  <AlertTriangle className="w-20 h-20 text-red-500 animate-pulse" />
                )}
              </div>

              <h2 className="text-4xl font-game text-white mb-4">
                {gameState === "victory"
                  ? p1Pos >= 100 && p2Pos >= 100
                    ? "BOTH SURVIVED!"
                    : p1Pos >= 100
                      ? "PLAYER 1 WINS!"
                      : "PLAYER 2 WINS!"
                  : "ELIMINATED"}
              </h2>

              <p className="text-zinc-400 mb-8 font-display text-xl">
                {gameState === "victory"
                  ? "Great teamwork! You survived the robot boss."
                  : "You moved during the Red Light!"}
              </p>

              <div className="flex gap-4 justify-center">
                <Button size="lg" className="voxel-btn-primary w-full" onClick={() => window.location.reload()}>
                  <RefreshCw className="mr-2 w-5 h-5" />
                  PLAY AGAIN
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {p1Eliminated || p2Eliminated ? (
        <div className="absolute inset-0 border-[20px] border-red-500/50 pointer-events-none animate-pulse z-40 mix-blend-overlay" />
      ) : null}
    </div>
  );
}
