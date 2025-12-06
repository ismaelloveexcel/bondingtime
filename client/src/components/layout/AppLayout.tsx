import { MainNav } from "@/components/navigation/MainNav";
import { TopBar } from "@/components/layout/TopBar";
import { type ReactNode } from "react";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex min-h-screen bg-[#050509] text-white">
      <MainNav />
      <div className="flex flex-1 flex-col">
        <TopBar />
        <main className="flex-1 overflow-y-auto px-4 py-8 lg:px-10">
          <div className="mx-auto w-full max-w-6xl space-y-10">{children}</div>
        </main>
      </div>
    </div>
  );
}
