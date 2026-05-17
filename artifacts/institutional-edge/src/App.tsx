import { useEffect, useRef } from "react";
import { ClerkProvider, SignIn, SignUp, Show, useClerk } from "@clerk/react";
import { publishableKeyFromHost } from "@clerk/react/internal";
import { shadcn } from "@clerk/themes";
import { Switch, Route, useLocation, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/home";
import TierFoundation from "@/pages/tier-foundation";
import TierCore from "@/pages/tier-core";
import TierElite from "@/pages/tier-elite";
import TierInstitutional from "@/pages/tier-institutional";
import CheckoutSuccess from "@/pages/checkout-success";
import Dashboard from "@/pages/dashboard";
import Plans from "@/pages/plans";
import Story from "@/pages/story";
import Testimonials from "@/pages/testimonials";
import Disclaimer from "@/pages/disclaimer";
import Terms from "@/pages/terms";
import Privacy from "@/pages/privacy";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

const clerkPubKey = publishableKeyFromHost(
  window.location.hostname,
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
);

const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;

function stripBase(path: string): string {
  return basePath && path.startsWith(basePath)
    ? path.slice(basePath.length) || "/"
    : path;
}

const clerkAppearance = {
  theme: shadcn,
  cssLayerName: "clerk",
  options: {
    logoPlacement: "inside" as const,
    logoLinkUrl: basePath || "/",
    logoImageUrl: `${window.location.origin}${basePath}/logo.svg`,
  },
  variables: {
    colorPrimary: "hsl(43, 74%, 66%)",
    colorForeground: "hsl(0, 0%, 94%)",
    colorMutedForeground: "hsl(217, 20%, 55%)",
    colorDanger: "hsl(0, 72%, 55%)",
    colorBackground: "hsl(217, 32%, 11%)",
    colorInput: "hsl(217, 32%, 17%)",
    colorInputForeground: "hsl(0, 0%, 94%)",
    colorNeutral: "hsl(217, 32%, 40%)",
    fontFamily: "'Inter', sans-serif",
    borderRadius: "0.5rem",
  },
  elements: {
    rootBox: "w-full flex justify-center",
    cardBox: "bg-[hsl(217,32%,13%)] border border-[hsl(217,32%,22%)] rounded-xl w-[440px] max-w-full overflow-hidden shadow-2xl",
    card: "!shadow-none !border-0 !bg-transparent !rounded-none",
    footer: "!shadow-none !border-0 !bg-transparent !rounded-none",
    headerTitle: "text-white font-bold",
    headerSubtitle: "text-[hsl(217,20%,55%)]",
    socialButtonsBlockButtonText: "text-white",
    formFieldLabel: "text-[hsl(0,0%,94%)] text-sm font-medium",
    footerActionLink: "text-[hsl(43,74%,66%)] hover:text-[hsl(43,74%,55%)] font-medium",
    footerActionText: "text-[hsl(217,20%,55%)]",
    dividerText: "text-[hsl(217,20%,55%)]",
    identityPreviewEditButton: "text-[hsl(43,74%,66%)]",
    formFieldSuccessText: "text-green-400",
    alertText: "text-[hsl(0,0%,94%)]",
    logoBox: "flex items-center justify-center my-2",
    logoImage: "h-8 w-auto",
    socialButtonsBlockButton: "border-[hsl(217,32%,25%)] bg-[hsl(217,32%,17%)] hover:bg-[hsl(217,32%,22%)] text-white",
    formButtonPrimary: "bg-[hsl(43,74%,66%)] text-[hsl(222,47%,11%)] hover:bg-[hsl(43,74%,58%)] font-semibold",
    formFieldInput: "bg-[hsl(217,32%,17%)] border-[hsl(217,32%,28%)] text-white",
    footerAction: "bg-transparent",
    dividerLine: "bg-[hsl(217,32%,25%)]",
    alert: "border-[hsl(0,40%,30%)] bg-[hsl(0,30%,15%)]",
    otpCodeFieldInput: "bg-[hsl(217,32%,17%)] border-[hsl(217,32%,28%)] text-white",
    formFieldRow: "",
    main: "",
  },
};

function SignInPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-[hsl(222,47%,11%)] px-4 py-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,hsl(43,74%,66%,0.06),transparent)] pointer-events-none" />
      <SignIn
        routing="path"
        path={`${basePath}/sign-in`}
        signUpUrl={`${basePath}/sign-up`}
        fallbackRedirectUrl={`${basePath}/dashboard`}
        appearance={clerkAppearance}
      />
    </div>
  );
}

function SignUpPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-[hsl(222,47%,11%)] px-4 py-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,hsl(43,74%,66%,0.06),transparent)] pointer-events-none" />
      <SignUp
        routing="path"
        path={`${basePath}/sign-up`}
        signInUrl={`${basePath}/sign-in`}
        fallbackRedirectUrl={`${basePath}/dashboard`}
        appearance={clerkAppearance}
      />
    </div>
  );
}

function HomeRedirect() {
  return (
    <>
      <Show when="signed-in">
        <Redirect to="/dashboard" />
      </Show>
      <Show when="signed-out">
        <Home />
      </Show>
    </>
  );
}

function DashboardRoute() {
  return (
    <>
      <Show when="signed-in">
        <Dashboard />
      </Show>
      <Show when="signed-out">
        <Redirect to="/sign-in" />
      </Show>
    </>
  );
}

function ClerkQueryClientCacheInvalidator() {
  const { addListener } = useClerk();
  const qc = useQueryClient();
  const prevUserIdRef = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const unsubscribe = addListener(({ user }) => {
      const userId = user?.id ?? null;
      if (prevUserIdRef.current !== undefined && prevUserIdRef.current !== userId) {
        qc.clear();
      }
      prevUserIdRef.current = userId;
    });
    return unsubscribe;
  }, [addListener, qc]);

  return null;
}

function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);
  return <>{children}</>;
}

function ClerkProviderWithRoutes() {
  const [, setLocation] = useLocation();

  return (
    <ClerkProvider
      publishableKey={clerkPubKey!}
      proxyUrl={clerkProxyUrl}
      appearance={clerkAppearance}
      signInUrl={`${basePath}/sign-in`}
      signUpUrl={`${basePath}/sign-up`}
      localization={{
        signIn: {
          start: {
            title: "Welcome back",
            subtitle: "Sign in to your membership account",
          },
        },
        signUp: {
          start: {
            title: "Create your account",
            subtitle: "Get started with Institutional Edge Trading",
          },
        },
      }}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <QueryClientProvider client={queryClient}>
        <ClerkQueryClientCacheInvalidator />
        <TooltipProvider>
          <ThemeProvider>
            <Switch>
              <Route path="/" component={HomeRedirect} />
              <Route path="/sign-in/*?" component={SignInPage} />
              <Route path="/sign-up/*?" component={SignUpPage} />
              <Route path="/dashboard" component={DashboardRoute} />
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
              <Route component={NotFound} />
            </Switch>
            <Toaster />
          </ThemeProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ClerkProvider>
  );
}

function App() {
  return (
    <WouterRouter base={basePath}>
      <ClerkProviderWithRoutes />
    </WouterRouter>
  );
}

export default App;
