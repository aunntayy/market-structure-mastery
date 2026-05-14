import { useState } from "react";
import { Link } from "wouter";
import { BarChart2, CheckCircle, ArrowRight, ArrowLeft, Star } from "lucide-react";
import { useCheckout } from "../hooks/use-checkout";
import { useProductPrices } from "../hooks/use-checkout";

const tiers = [
  {
    tier: "Tier 1",
    name: "Foundation Access",
    badge: "Starter",
    monthly: "$29",
    oneTime: "$97",
    accentColor: "hsl(210,50%,65%)",
    featured: false,
    applicationOnly: false,
    href: "/tier-foundation",
    productName: "Foundation Access",
    includes: [
      "Beginner trading foundations",
      "Introduction to market structure",
      "Basic liquidity concepts",
      "Risk management fundamentals",
      "Weekly market watchlists",
      "Beginner Discord access",
      "Educational updates",
    ],
    cta: "Get Started",
  },
  {
    tier: "Tier 2",
    name: "Institutional Edge Core",
    badge: "Core",
    monthly: "$79",
    oneTime: "$297",
    accentColor: "hsl(43,74%,66%)",
    featured: true,
    applicationOnly: false,
    href: "/tier-core",
    productName: "Institutional Edge Core",
    includes: [
      "Full course access",
      "Institutional-style trading concepts",
      "Liquidity and imbalance education",
      "Fair Value Gap (FVG) models",
      "Trade execution frameworks",
      "Detailed trade breakdowns",
      "Core Discord community access",
      "Weekly educational updates",
    ],
    cta: "Most Popular — Join Core",
  },
  {
    tier: "Tier 3",
    name: "Elite Trader Mentorship",
    badge: "Mentorship",
    monthly: "$249",
    oneTime: "",
    accentColor: "hsl(280,60%,70%)",
    featured: false,
    applicationOnly: false,
    href: "/tier-elite",
    productName: "Elite Trader Mentorship",
    includes: [
      "Everything in Institutional Edge Core",
      "Weekly live mentorship sessions",
      "Trade review discussions",
      "Trader psychology coaching",
      "Execution refinement",
      "Accountability systems",
      "Priority Q&A support",
      "Private mentorship channels",
    ],
    cta: "Join Mentorship",
  },
  {
    tier: "Tier 4",
    name: "Institutional Circle",
    badge: "Elite",
    monthly: "",
    oneTime: "",
    accentColor: "hsl(0,70%,70%)",
    featured: false,
    applicationOnly: true,
    href: "/tier-institutional",
    productName: "",
    includes: [
      "Personalized feedback",
      "Advanced trade discussions",
      "Private mentorship access",
      "Direct communication opportunities",
      "Priority educational support",
      "Exclusive strategy discussions",
      "Advanced execution analysis",
    ],
    cta: "Apply Now",
  },
];

function TierCard({
  tier,
  billing,
}: {
  tier: (typeof tiers)[number];
  billing: "monthly" | "lifetime";
}) {
  const { checkout, isLoading } = useCheckout();
  const { monthly, lifetime } = useProductPrices(tier.productName);

  const handleBuy = () => {
    const price = billing === "monthly" ? monthly : (lifetime ?? monthly);
    if (price) checkout(price.id);
  };

  const displayPrice = billing === "monthly" ? tier.monthly : (tier.oneTime || tier.monthly);
  const priceSuffix = billing === "monthly" ? "/mo" : (tier.oneTime ? " one-time" : "/mo");

  return (
    <div
      className={`relative rounded-xl border flex flex-col transition-all duration-300 overflow-hidden ${
        tier.featured
          ? "bg-[hsl(43,40%,12%)] border-[hsl(43,74%,40%)] ring-1 ring-[hsl(43,74%,66%,0.3)] scale-[1.02]"
          : "bg-[hsl(217,32%,13%)] border-[hsl(217,32%,20%)] hover:border-[hsl(217,32%,30%)]"
      }`}
    >
      {tier.featured && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[hsl(43,74%,66%)] to-transparent" />
      )}

      <div className="p-6 flex flex-col flex-1">
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium tracking-widest uppercase" style={{ color: tier.accentColor }}>
              {tier.badge}
            </span>
            {tier.featured && (
              <div className="flex items-center gap-1 bg-[hsl(43,74%,66%,0.15)] border border-[hsl(43,74%,66%,0.3)] rounded-full px-2 py-0.5">
                <Star className="w-3 h-3 text-primary fill-primary" />
                <span className="text-xs text-primary font-medium">Best Value</span>
              </div>
            )}
          </div>
          <h3 className="font-display font-bold text-lg text-foreground leading-tight mb-1">{tier.name}</h3>
          <p className="text-xs text-muted-foreground">{tier.tier}</p>
        </div>

        <div className="mb-6">
          {tier.applicationOnly ? (
            <div>
              <span className="font-display font-bold text-2xl text-foreground">Application Only</span>
              <p className="text-xs text-muted-foreground mt-1">Limited spots available</p>
            </div>
          ) : (
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-display font-bold text-4xl text-foreground">{displayPrice}</span>
                <span className="text-muted-foreground text-sm">{priceSuffix}</span>
              </div>
              {billing === "monthly" && tier.oneTime && (
                <p className="text-xs text-muted-foreground mt-1">or {tier.oneTime} for lifetime access</p>
              )}
              {billing === "monthly" && !tier.oneTime && !tier.applicationOnly && (
                <p className="text-xs text-muted-foreground mt-1">Monthly only</p>
              )}
            </div>
          )}
        </div>

        <div className="space-y-2.5 mb-6 flex-1">
          {tier.includes.map((item, j) => (
            <div key={j} className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: tier.accentColor }} strokeWidth={2} />
              <span className="text-sm text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {tier.applicationOnly ? (
            <Link
              href={tier.href}
              className="w-full py-3 rounded font-semibold text-sm transition-all border border-[hsl(217,32%,28%)] text-foreground hover:border-[hsl(217,32%,40%)] hover:bg-[hsl(217,32%,20%)] flex items-center justify-center"
            >
              {tier.cta}
            </Link>
          ) : (
            <button
              onClick={handleBuy}
              disabled={isLoading}
              className={`w-full py-3 rounded font-semibold text-sm transition-all disabled:opacity-60 ${
                tier.featured
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "border border-[hsl(217,32%,28%)] text-foreground hover:border-[hsl(217,32%,40%)] hover:bg-[hsl(217,32%,20%)]"
              }`}
            >
              {isLoading ? "Redirecting…" : tier.cta}
            </button>
          )}
          {tier.href && (
            <Link
              href={tier.href}
              className="flex items-center justify-center gap-1.5 w-full py-2 text-xs font-medium transition-colors hover:text-foreground"
              style={{ color: tier.accentColor }}
            >
              Learn More
              <ArrowRight className="w-3 h-3" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Plans() {
  const [billing, setBilling] = useState<"monthly" | "lifetime">("monthly");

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
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">Memberships</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Choose Your Level
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            Start where you are. Upgrade when you are ready. Every tier is designed to give you exactly what you need at that stage.
          </p>

          <div className="inline-flex items-center bg-[hsl(217,32%,14%)] border border-[hsl(217,32%,20%)] rounded-lg p-1">
            <button
              onClick={() => setBilling("monthly")}
              className={`px-5 py-2 rounded text-sm font-medium transition-all ${
                billing === "monthly"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling("lifetime")}
              className={`px-5 py-2 rounded text-sm font-medium transition-all ${
                billing === "lifetime"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              One-Time
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {tiers.map((tier) => (
            <TierCard key={tier.tier} tier={tier} billing={billing} />
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          All memberships are for educational purposes only. Not financial advice.
          Trading involves significant risk of loss.
        </p>
      </main>
    </div>
  );
}
