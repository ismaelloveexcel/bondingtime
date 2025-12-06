import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center gap-6">
      <div className="text-center space-y-4">
        <p className="text-sm font-mono text-white/60">Error 404</p>
        <h1 className="text-4xl font-game">Portal Offline</h1>
        <p className="max-w-md text-zinc-400 font-display">
          We couldn't find that page. Maybe the Boss turned it into voxels?
        </p>
      </div>
      <Link href="/" className="voxel-btn-primary inline-flex items-center gap-2">
        Return Home
      </Link>
    </div>
  );
}
