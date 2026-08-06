import { useEffect, useRef } from "react";
import { Switch, Route, useLocation, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/home";
import TierFoundation from "@/pages/tier-foundation";
import TierCore from "@/pages/tier-core";
import TierElite from "@/pages/tier-elite";
import TierInstitutional from "@/pages/tier-institutional";
import CheckoutSuccess from "@/pages/checkout-success";
import Plans from "@/pages/plans";
import Story from "@/pages/story";
import Testimonials from "@/pages/testimonials";
import Disclaimer from "@/pages/disclaimer";
import Terms from "@/pages/terms";
import Privacy from "@/pages/privacy";
import AdminApprovals from "@/pages/admin-approvals";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

function AppRoutes() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/tier-foundation" component={TierFoundation} />
            <Route path="/tier-core" component={TierCore} />
            <Route path="/tier-elite" component={TierElite} />
            <Route path="/tier-institutional" component={TierInstitutional} />
            <Route path="/checkout/success" component={CheckoutSuccess} />
            <Route path="/plans" component={Plans} />
            <Route path="/story" component={Story} />
            <Route path="/testimonials" component={Testimonials} />
            <Route path="/disclaimer" component={Disclaimer} />
            <Route path="/terms" component={Terms} />
            <Route path="/privacy" component={Privacy} />
            <Route path="/admin/approvals" component={AdminApprovals} />
            <Route component={NotFound} />
          </Switch>
          <Toaster />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);
  return <>{children}</>;
}

function App() {
  return (
    <WouterRouter base={basePath}>
      <AppRoutes />
    </WouterRouter>
  );
}

export default App;
