import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { CheckCircle, ArrowLeft, BarChart2, Star, Loader2 } from "lucide-react";
import { useProductPrices, useCheckout } from "@/hooks/use-checkout";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? "visible" : "hidden"} className={className}>
      {children}
    </motion.div>
  );
}

const included = [
  "Full course access",
  "Institutional-style trading concepts",
  "Liquidity and imbalance education",
  "Fair Value Gap (FVG) models",
  "Trade execution frameworks",
  "Detailed trade breakdowns",
  "Core Discord community access",
  "Weekly educational updates",
];

const bestFor = [
  "Traders wanting a complete institutional framework",
  "Students pursuing funded account evaluations",
  "Traders seeking structured execution models",
];

export default function TierCore() {
  const { monthly, lifetime, isLoading: pricesLoading } = useProductPrices("Institutional Edge Core");
  const { checkout, isLoading: checkoutLoading } = useCheckout();

  const handleCheckout = (priceId: string | undefined) => {
    if (!priceId) return;
    checkout(priceId);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 bg-[hsl(222,47%,9%)] border-b border-[hsl(217,32%,17%)]" data-testid="tier-header">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" data-testid="tier-logo">
            <div className="w-7 h-7 rounded bg-primary flex items-center justify-center">
              <BarChart2 className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <span className="font-display font-bold text-sm text-foreground">
              Institutional<span className="text-primary">Edge</span> Trading
            </span>
          </Link>
          <Link
            href="/#pricing"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            data-testid="back-to-memberships"
          >
            <ArrowLeft className="w-4 h-4" />
            All Memberships
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-20">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="mb-16">
            <div className="inline-flex items-center gap-2 bg-[hsl(43,74%,66%,0.1)] border border-[hsl(43,74%,66%,0.3)] rounded-full px-4 py-1.5 mb-6">
              <Star className="w-3.5 h-3.5 text-primary fill-primary" />
              <span className="text-xs font-medium tracking-widest uppercase text-primary">Tier 2 — Most Popular</span>
            </div>
            <h1 className="font-display font-bold text-5xl md:text-6xl text-foreground mb-4 leading-tight">
              Institutional Edge Core
            </h1>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="font-display font-bold text-4xl text-foreground">$79</span>
              <span className="text-muted-foreground text-lg">/month</span>
              <span className="text-muted-foreground text-sm ml-2">or $297 one-time for lifetime access</span>
            </div>
            <div className="h-px bg-[hsl(217,32%,20%)] mb-10" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3 space-y-10">
              <motion.div variants={fadeUp}>
                <h2 className="font-display font-semibold text-xl text-foreground mb-4">About This Membership</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Institutional Edge Core is the main educational program built for traders wanting a deeper understanding of institutional-style trading concepts and structured execution models. This tier focuses heavily on market structure, liquidity behavior, execution timing, and disciplined trade planning.
                  </p>
                  <p>
                    Students will gain access to the full course library, detailed trade breakdowns, execution concepts, and advanced educational material focused on helping traders develop a more professional approach to the market.
                  </p>
                  <p>
                    The objective of this tier is to help traders build consistency, improve decision-making, and develop the structure needed to pursue funded account opportunities responsibly.
                  </p>
                </div>
              </motion.div>

              <motion.div variants={fadeUp}>
                <h2 className="font-display font-semibold text-xl text-foreground mb-5">What's Included</h2>
                <div className="space-y-3">
                  {included.map((item, i) => (
                    <div key={i} className="flex items-start gap-3" data-testid={`core-include-${i}`}>
                      <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" strokeWidth={2} />
                      <span className="text-foreground text-sm leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp}>
                <h2 className="font-display font-semibold text-xl text-foreground mb-5">Best For</h2>
                <div className="space-y-2">
                  {bestFor.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 bg-[hsl(43,40%,10%)] border border-[hsl(43,74%,40%,0.3)] rounded-lg px-4 py-3" data-testid={`core-bestfor-${i}`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-2">
              <motion.div
                variants={fadeUp}
                className="sticky top-24 bg-[hsl(43,40%,12%)] border border-[hsl(43,74%,40%)] ring-1 ring-[hsl(43,74%,66%,0.2)] rounded-xl p-6 overflow-hidden relative"
                data-testid="core-cta-card"
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />

                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-display font-bold text-foreground text-lg">Institutional Edge Core</h3>
                </div>
                <p className="text-xs text-muted-foreground mb-6">Tier 2 — Recommended</p>

                <div className="mb-4 bg-[hsl(222,47%,11%)] border border-[hsl(217,32%,20%)] rounded-lg p-4">
                  <p className="text-xs text-muted-foreground mb-1">Monthly</p>
                  <p className="font-display font-bold text-3xl text-foreground">$79<span className="text-muted-foreground text-base font-normal">/mo</span></p>
                </div>
                <div className="mb-8 bg-[hsl(222,47%,11%)] border border-[hsl(217,32%,20%)] rounded-lg p-4">
                  <p className="text-xs text-muted-foreground mb-1">One-Time (Lifetime)</p>
                  <p className="font-display font-bold text-3xl text-foreground">$297</p>
                </div>

                <button
                  onClick={() => handleCheckout(monthly?.id)}
                  disabled={pricesLoading || checkoutLoading || !monthly}
                  className="w-full py-3.5 rounded bg-primary hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed text-primary-foreground font-semibold text-sm transition-colors mb-3 flex items-center justify-center gap-2"
                  data-testid="core-join-btn"
                >
                  {checkoutLoading || pricesLoading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> {pricesLoading ? "Loading…" : "Processing…"}</>
                  ) : (
                    "Join Core — $79/mo"
                  )}
                </button>
                <button
                  onClick={() => handleCheckout(lifetime?.id)}
                  disabled={pricesLoading || checkoutLoading || !lifetime}
                  className="w-full py-3.5 rounded border border-[hsl(217,32%,28%)] text-foreground hover:border-[hsl(217,32%,40%)] hover:bg-[hsl(217,32%,20%)] disabled:opacity-60 disabled:cursor-not-allowed font-semibold text-sm transition-colors mb-6 flex items-center justify-center gap-2"
                  data-testid="core-lifetime-btn"
                >
                  {checkoutLoading || pricesLoading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> {pricesLoading ? "Loading…" : "Processing…"}</>
                  ) : (
                    "Lifetime Access — $297"
                  )}
                </button>

                <p className="text-xs text-muted-foreground text-center">Cancel monthly plan at any time.</p>
              </motion.div>
            </div>
          </div>
        </AnimatedSection>
      </main>

      <footer className="border-t border-[hsl(217,32%,17%)] py-8 px-6 mt-16">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs text-muted-foreground">
            Educational purposes only. Not financial advice. Trading involves significant risk of loss.
          </p>
        </div>
      </footer>
    </div>
  );
}
