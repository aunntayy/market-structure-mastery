import { useState } from "react";
import { Link } from "wouter";
import { BarChart2, CheckCircle, ArrowLeft, Loader2 } from "lucide-react";
import { useProducts, useCheckout } from "@/hooks/use-checkout";

const programIncludes = [
  "8 structured modules — SMC, Volume Profile, execution & psychology",
  "Smart Money Concepts: BOS, CHoCH, liquidity sweeps, premium & discount zones",
  "Volume Profile mastery: POC, HVN/LVN, Value Area, session profiles",
  "Combined SMC + Volume Profile confluence strategies (your real edge)",
  "Execution models: entry triggers, confirmation, trade management, scaling",
  "Risk management framework: position sizing, drawdown rules, R:R",
  "Live market breakdowns: weekly walkthroughs and recorded examples",
  "Discord community access and ongoing educational updates",
];

export default function Plans() {
  const [billing, setBilling] = useState<"monthly" | "lifetime">("monthly");
  const { data: products, isLoading: productsLoading } = useProducts();
  const { checkout, isLoading: checkoutLoading } = useCheckout();

  const product = products?.[0] ?? null;
  const monthly = product?.prices.find((p) => !!p.recurring) ?? null;
  const lifetime = product?.prices.find((p) => p.type === "one_time") ?? null;
  const currentPrice = billing === "monthly" ? monthly : (lifetime ?? monthly);
  const hasLifetime = !!lifetime;

  const formatPrice = (amount: number | null) => {
    if (!amount) return null;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "usd",
      maximumFractionDigits: 0,
    }).format(amount / 100);
  };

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

      <main className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">The Program</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Institutional Edge Program
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Institutional-style trading education focused on Smart Money Concepts, Volume Profile,
            liquidity behavior, and disciplined execution.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3 space-y-3">
            <p className="text-sm font-semibold text-foreground mb-5">Everything inside the program:</p>
            {programIncludes.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" strokeWidth={2} />
                <p className="text-muted-foreground text-sm leading-relaxed">{item}</p>
              </div>
            ))}
            <div className="mt-8 pt-6 border-t border-[hsl(217,32%,20%)]">
              <p className="text-sm text-muted-foreground italic leading-relaxed">
                "Learn to understand how liquidity, positioning, and market participation influence
                price behavior — using institutional-style concepts and structured execution models."
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-[hsl(217,32%,13%)] border border-[hsl(43,74%,40%)] rounded-xl overflow-hidden ring-1 ring-[hsl(43,74%,66%,0.2)]">
              <div className="h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />
              <div className="p-6">
                <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">Enroll Now</p>

                {hasLifetime && (
                  <div className="flex items-center bg-[hsl(217,32%,17%)] border border-[hsl(217,32%,24%)] rounded-lg p-1 mb-5">
                    <button
                      onClick={() => setBilling("monthly")}
                      className={`flex-1 py-1.5 rounded text-sm font-medium transition-all ${
                        billing === "monthly"
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      Monthly
                    </button>
                    <button
                      onClick={() => setBilling("lifetime")}
                      className={`flex-1 py-1.5 rounded text-sm font-medium transition-all ${
                        billing === "lifetime"
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      One-Time
                    </button>
                  </div>
                )}

                <div className="mb-6">
                  {productsLoading ? (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="text-sm">Loading…</span>
                    </div>
                  ) : currentPrice ? (
                    <>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display font-bold text-4xl text-foreground">
                          {formatPrice(currentPrice.unit_amount)}
                        </span>
                        <span className="text-muted-foreground text-sm">
                          {billing === "monthly" ? "/month" : " one-time"}
                        </span>
                      </div>
                      {billing === "monthly" && hasLifetime && (
                        <p className="text-xs text-muted-foreground mt-1">
                          or {formatPrice(lifetime?.unit_amount ?? null)} for lifetime access
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="text-lg font-semibold text-foreground">Contact for pricing</p>
                  )}
                </div>

                <button
                  onClick={() => currentPrice && checkout(currentPrice.id)}
                  disabled={!currentPrice || checkoutLoading}
                  className="w-full py-3.5 rounded font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-all disabled:opacity-50"
                  data-testid="tier-cta-0"
                >
                  {checkoutLoading ? "Redirecting…" : "Join the Program"}
                </button>

                <div className="mt-4 space-y-2">
                  {[
                    "Instant access after enrollment",
                    "Discord community included",
                    "Cancel anytime (monthly)",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-primary/60" />
                      <p className="text-xs text-muted-foreground">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-[hsl(217,32%,17%)] py-6 px-6 mt-8">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs text-muted-foreground">
            Educational purposes only. Not financial advice. Trading involves significant risk of loss.
          </p>
        </div>
      </footer>
    </div>
  );
}
