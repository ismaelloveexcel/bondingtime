import { Route, Switch, useLocation } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";

import { queryClient } from "@/lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/layout/AppLayout";
import Home from "@/pages/Home";
import LoungePage from "@/pages/lounge";
import ResidencePage from "@/pages/residence";
import GardenPage from "@/pages/garden";
import PetsPage from "@/pages/pets";
import QuestsPage from "@/pages/quests";
import MemoriesPage from "@/pages/memories";
import Game from "@/pages/Game";
import NotFound from "@/pages/not-found";

function ImmersiveRoutes() {
  return (
    <Switch>
      <Route path="/game" component={Game} />
      <Route component={NotFound} />
    </Switch>
  );
}

function ShellRoutes() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/lounge" component={LoungePage} />
        <Route path="/residence" component={ResidencePage} />
        <Route path="/gardens" component={GardenPage} />
        <Route path="/pets" component={PetsPage} />
        <Route path="/quests" component={QuestsPage} />
        <Route path="/memories" component={MemoriesPage} />
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

function RoutedContent() {
  const [location] = useLocation();
  if (location === "/game") {
    return <ImmersiveRoutes />;
  }
  return <ShellRoutes />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <RoutedContent />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
