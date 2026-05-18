import { useState } from "react";
import { Link } from "wouter";
import { useUser, useClerk } from "@clerk/react";
import { useQuery, useMutation } from "@tanstack/react-query";
import {
  BarChart2, BookOpen, LogOut, ChevronRight, ExternalLink,
  CheckCircle, Lock, Loader2, Settings, User, Zap,
} from "lucide-react";

interface SubscriptionData {
  subscription: {
    id: string;
    status: string;
    tierName: string | null;
    currentPeriodEnd: number | null;
    isLifetime: boolean;
  } | null;
  customerId: string | null;
}

function useSubscription(email: string | undefined) {
  return useQuery<SubscriptionData>({
    queryKey: ["subscription", email],
    queryFn: async () => {
      const url = email
        ? `/api/me/subscription?email=${encodeURIComponent(email)}`
        : `/api/me/subscription`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch subscription");
      return res.json();
    },
    retry: 1,
    staleTime: 0,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  });
}

function useBillingPortal() {
  return useMutation({
    mutationFn: async (email: string) => {
      const res = await fetch("/api/me/billing-portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Failed to open billing portal");
      }
      const { url } = await res.json();
      window.location.href = url;
    },
  });
}

const courseModules = [
  { title: "Market Foundations", lessons: 6, available: true },
  { title: "Market Structure — SMC Core", lessons: 9, available: true },
  { title: "Volume Profile", lessons: 8, available: true },
  { title: "SMC + Volume Profile Combined", lessons: 7, available: false },
  { title: "Execution Models", lessons: 9, available: false },
  { title: "Risk Management", lessons: 6, available: false },
  { title: "Psychology & Discipline", lessons: 7, available: false },
  { title: "Live Market Breakdowns", lessons: 8, available: false },
];

function TierBadge({ name }: { name: string | null }) {
  if (!name) return null;
  const map: Record<string, { color: string; icon: React.ReactNode }> = {
    "Foundation Access": { color: "hsl(210,50%,65%)", icon: <BookOpen className="w-4 h-4" /> },
    "Institutional Edge Core": { color: "hsl(43,74%,66%)", icon: <BarChart2 className="w-4 h-4" /> },
    "Elite Trader Mentorship": { color: "hsl(280,60%,70%)", icon: <Zap className="w-4 h-4" /> },
  };
  const tier = map[name] ?? { color: "hsl(43,74%,66%)", icon: <CheckCircle className="w-4 h-4" /> };
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border"
      style={{ color: tier.color, borderColor: `${tier.color}40`, background: `${tier.color}15` }}
    >
      {tier.icon}
      {name}
    </span>
  );
}

export default function Dashboard() {
  const { user } = useUser();
  const { signOut, openUserProfile } = useClerk();
  const [signingOut, setSigningOut] = useState(false);

  const email = user?.primaryEmailAddress?.emailAddress;
  const { data: subData, isLoading: subLoading } = useSubscription(email);
  const billingPortal = useBillingPortal();

  const initials = user
    ? ((user.firstName?.[0] ?? "") + (user.lastName?.[0] ?? "")).toUpperCase() || user.username?.[0]?.toUpperCase() || "U"
    : "U";

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOut({ redirectUrl: "/" });
  };

  const handleBillingPortal = () => {
    if (!email) return;
    billingPortal.mutate(email);
  };

  const periodEnd = subData?.subscription?.currentPeriodEnd
    ? new Date(subData.subscription.currentPeriodEnd * 1000).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null;
  const isLifetime = subData?.subscription?.isLifetime ?? false;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 bg-[hsl(222,47%,9%)] border-b border-[hsl(217,32%,17%)]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-primary flex items-center justify-center">
              <BarChart2 className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <span className="font-display font-bold text-sm text-foreground">
              Institutional<span className="text-primary">Edge</span> Trading
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                <span className="text-primary font-semibold text-xs">{initials}</span>
              </div>
              <span>{user?.firstName ?? user?.username ?? "Member"}</span>
            </div>
            <button
              onClick={handleSignOut}
              disabled={signingOut}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded border border-[hsl(217,32%,20%)] hover:border-[hsl(217,32%,32%)] hover:bg-[hsl(217,32%,16%)]"
              data-testid="sign-out-btn"
            >
              {signingOut ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogOut className="w-4 h-4" />}
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="font-display font-bold text-3xl text-foreground mb-1">
            Welcome back{user?.firstName ? `, ${user.firstName}` : ""}
          </h1>
          <p className="text-muted-foreground">Here's your membership overview.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <div className="lg:col-span-2 bg-[hsl(217,32%,13%)] border border-[hsl(217,32%,22%)] rounded-xl p-6" data-testid="subscription-card">
            <div className="flex items-start justify-between mb-5">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">Active Membership</p>
                {subLoading ? (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm">Loading…</span>
                  </div>
                ) : subData?.subscription ? (
                  <>
                    <TierBadge name={subData.subscription.tierName} />
                    <p className="text-xs text-muted-foreground mt-3">
                      {isLifetime
                        ? <span className="text-primary font-medium">Lifetime access — no renewal needed</span>
                        : periodEnd
                          ? <>Next billing date: <span className="text-foreground">{periodEnd}</span></>
                          : null}
                    </p>
                  </>
                ) : (
                  <p className="text-foreground font-medium">No active subscription</p>
                )}
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
            </div>

            {subData?.subscription ? (
              <button
                onClick={handleBillingPortal}
                disabled={billingPortal.isPending}
                className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors disabled:opacity-60"
                data-testid="manage-billing-btn"
              >
                {billingPortal.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ExternalLink className="w-4 h-4" />
                )}
                Manage Billing & Subscription
              </button>
            ) : (
              <Link
                href="/plans"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm px-5 py-2.5 rounded transition-colors"
              >
                View Membership Plans
                <ChevronRight className="w-4 h-4" />
              </Link>
            )}
          </div>

          <div className="bg-[hsl(217,32%,13%)] border border-[hsl(217,32%,22%)] rounded-xl p-6">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">Account</p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0">
                  <span className="text-primary font-bold text-sm">{initials}</span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {user?.firstName && user?.lastName
                      ? `${user.firstName} ${user.lastName}`
                      : user?.username ?? "Member"}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">{email ?? ""}</p>
                </div>
              </div>
            </div>
            <div className="mt-5 pt-4 border-t border-[hsl(217,32%,20%)]">
              <button
                onClick={() => openUserProfile({
                  appearance: {
                    elements: {
                      rootBox: "w-full flex justify-center",
                      cardBox: "w-[820px] max-w-[95vw] min-h-[560px]",
                    },
                  },
                })}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Settings className="w-4 h-4" />
                Account Settings
              </button>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-xl text-foreground">Course Content</h2>
            {!subData?.subscription && (
              <span className="text-xs text-muted-foreground bg-[hsl(217,32%,17%)] border border-[hsl(217,32%,25%)] px-3 py-1 rounded-full">
                Upgrade to unlock all modules
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {courseModules.map((module, i) => {
              const unlocked = !!subData?.subscription || module.available;
              return (
                <div
                  key={i}
                  className={`bg-[hsl(217,32%,13%)] border rounded-xl p-5 transition-all ${
                    unlocked
                      ? "border-[hsl(217,32%,22%)] hover:border-[hsl(217,32%,32%)] cursor-pointer"
                      : "border-[hsl(217,32%,18%)] opacity-60"
                  }`}
                  data-testid={`course-module-${i}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      unlocked ? "bg-primary/10 border border-primary/20" : "bg-[hsl(217,32%,18%)] border border-[hsl(217,32%,22%)]"
                    }`}>
                      {unlocked
                        ? <BookOpen className="w-4 h-4 text-primary" />
                        : <Lock className="w-4 h-4 text-muted-foreground" />
                      }
                    </div>
                    {unlocked && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
                  </div>
                  <h3 className="font-medium text-sm text-foreground mb-1 leading-snug">{module.title}</h3>
                  <p className="text-xs text-muted-foreground">{module.lessons} lessons</p>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <footer className="border-t border-[hsl(217,32%,17%)] py-6 px-6 mt-16">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs text-muted-foreground">
            Educational purposes only. Not financial advice. Trading involves significant risk of loss.
          </p>
        </div>
      </footer>
    </div>
  );
}
