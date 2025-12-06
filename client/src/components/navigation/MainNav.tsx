import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  MonitorPlay,
  House,
  Trees,
  PawPrint,
  ScrollText,
  Image as ImageIcon,
  Joystick,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Lounge", href: "/lounge", icon: MonitorPlay },
  { label: "Residences", href: "/residence", icon: House },
  { label: "Gardens", href: "/gardens", icon: Trees },
  { label: "Pets", href: "/pets", icon: PawPrint },
  { label: "Quests", href: "/quests", icon: ScrollText },
  { label: "Memories", href: "/memories", icon: ImageIcon },
  { label: "Arcade", href: "/game", icon: Joystick },
];

export function MainNav() {
  const [location] = useLocation();

  return (
    <aside className="hidden lg:flex lg:flex-col lg:gap-8 lg:border-r lg:border-white/5 lg:bg-black/40 lg:px-6 lg:py-8">
      <div>
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/60">Bonded Hub</p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white">Rae × Milo</h1>
      </div>
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = location === item.href;
          return (
            <Link key={item.href} href={item.href} className="no-underline">
              <span
                className={cn(
                  "group flex items-center gap-3 rounded-2xl border border-transparent px-4 py-3 text-sm font-medium transition",
                  active
                    ? "border-white/20 bg-white/10 text-white"
                    : "text-white/50 hover:border-white/10 hover:bg-white/5 hover:text-white",
                )}
              >
                <Icon className={cn("h-4 w-4", active ? "text-white" : "text-white/50 group-hover:text-white" )} />
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
