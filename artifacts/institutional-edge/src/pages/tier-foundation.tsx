import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { CheckCircle, ArrowLeft, ArrowRight, BarChart2, Loader2 } from "lucide-react";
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
  "Beginner trading foundations",
  "Introduction to market structure",
  "Basic liquidity concepts",
  "Risk management fundamentals",
  "Weekly market watchlists",
  "Beginner Discord access",
  "Educational updates",
];

const bestFor = [
  "New traders with little to no prior experience",
  "Traders struggling with consistency",
  "Students wanting a structured starting point",
];

export default function TierFoundation() {
  const { monthly, lifetime, isLoading: pricesLoading } = useProductPrices("Foundation Access");
  const { checkout, isLoading: checkoutLoading } = useCheckout();

  const handleCheckout = (priceId: string | undefined) => {
    if (!priceId) return;
    checkout(priceId);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 bg-[hsl(222,47%,9%)] border-b border-[hsl(217,32%,17%)]" data-testid="tier-header">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group" data-testid="tier-logo">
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
            <div className="inline-flex items-center gap-2 bg-[hsl(210,50%,65%,0.1)] border border-[hsl(210,50%,65%,0.25)] rounded-full px-4 py-1.5 mb-6">
              <span className="text-xs font-medium tracking-widest uppercase text-[hsl(210,50%,70%)]">Tier 1 — Starter</span>
            </div>
            <h1 className="font-display font-bold text-5xl md:text-6xl text-foreground mb-4 leading-tight">
              Foundation Access
            </h1>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="font-display font-bold text-4xl text-foreground">$29</span>
              <span className="text-muted-foreground text-lg">/month</span>
              <span className="text-muted-foreground text-sm ml-2">or $97 one-time for lifetime access</span>
            </div>
            <div className="h-px bg-[hsl(217,32%,20%)] mb-10" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3 space-y-10">
              <motion.div variants={fadeUp}>
                <h2 className="font-display font-semibold text-xl text-foreground mb-4">About This Membership</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Foundation Access is designed for beginners and developing traders who want to build a strong understanding of how the market moves before focusing on advanced execution. This tier focuses on creating structure, discipline, and consistency through simplified educational material and guided learning.
                  </p>
                  <p>
                    Students will learn the fundamentals of market structure, session behavior, liquidity concepts, and the basics of risk management. The goal of this tier is to help traders avoid common beginner mistakes while developing a repeatable process and stronger market understanding.
                  </p>
                  <p>
                    This membership also provides access to the beginner community, weekly watchlists, and educational updates to help students stay engaged and continue improving over time.
                  </p>
                </div>
              </motion.div>

              <motion.div variants={fadeUp}>
                <h2 className="font-display font-semibold text-xl text-foreground mb-5">What's Included</h2>
                <div className="space-y-3">
                  {included.map((item, i) => (
                    <div key={i} className="flex items-start gap-3" data-testid={`foundation-include-${i}`}>
                      <CheckCircle className="w-5 h-5 text-[hsl(210,50%,65%)] shrink-0 mt-0.5" strokeWidth={2} />
                      <span className="text-foreground text-sm leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp}>
                <h2 className="font-display font-semibold text-xl text-foreground mb-5">Best For</h2>
                <div className="space-y-2">
                  {bestFor.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 bg-[hsl(217,32%,14%)] border border-[hsl(217,32%,20%)] rounded-lg px-4 py-3" data-testid={`foundation-bestfor-${i}`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-[hsl(210,50%,65%)] shrink-0 mt-1.5" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-2">
              <motion.div
                variants={fadeUp}
                className="sticky top-24 bg-[hsl(217,32%,13%)] border border-[hsl(217,32%,22%)] rounded-xl p-6"
                data-testid="foundation-cta-card"
              >
                <h3 className="font-display font-bold text-foreground text-lg mb-1">Foundation Access</h3>
                <p className="text-xs text-muted-foreground mb-6">Tier 1 — Starter</p>

                <div className="mb-4 bg-[hsl(222,47%,11%)] border border-[hsl(217,32%,20%)] rounded-lg p-4">
                  <p className="text-xs text-muted-foreground mb-1">Monthly</p>
                  <p className="font-display font-bold text-3xl text-foreground">$29<span className="text-muted-foreground text-base font-normal">/mo</span></p>
                </div>
                <div className="mb-8 bg-[hsl(222,47%,11%)] border border-[hsl(217,32%,20%)] rounded-lg p-4">
                  <p className="text-xs text-muted-foreground mb-1">One-Time (Lifetime)</p>
                  <p className="font-display font-bold text-3xl text-foreground">$97</p>
                </div>

                <button
                  onClick={() => handleCheckout(monthly?.id)}
                  disabled={pricesLoading || checkoutLoading || !monthly}
                  className="w-full py-3.5 rounded bg-[hsl(210,50%,50%)] hover:bg-[hsl(210,50%,45%)] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors mb-3 flex items-center justify-center gap-2"
                  data-testid="foundation-join-btn"
                >
                  {checkoutLoading || pricesLoading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> {pricesLoading ? "Loading…" : "Processing…"}</>
                  ) : (
                    "Get Started — $29/mo"
                  )}
                </button>
                <button
                  onClick={() => handleCheckout(lifetime?.id)}
                  disabled={pricesLoading || checkoutLoading || !lifetime}
                  className="w-full py-3.5 rounded border border-[hsl(217,32%,28%)] text-foreground hover:border-[hsl(217,32%,40%)] hover:bg-[hsl(217,32%,20%)] disabled:opacity-60 disabled:cursor-not-allowed font-semibold text-sm transition-colors mb-6 flex items-center justify-center gap-2"
                  data-testid="foundation-lifetime-btn"
                >
                  {checkoutLoading || pricesLoading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> {pricesLoading ? "Loading…" : "Processing…"}</>
                  ) : (
                    "Lifetime Access — $97"
                  )}
                </button>

                <p className="text-xs text-muted-foreground text-center mb-4">Cancel monthly plan at any time.</p>

                <div className="border-t border-[hsl(217,32%,20%)] pt-4">
                  <p className="text-xs text-muted-foreground text-center mb-3">Want the full framework?</p>
                  <Link
                    href="/tier-core"
                    className="flex items-center justify-center gap-2 text-sm text-primary hover:text-primary/80 font-medium transition-colors"
                    data-testid="upgrade-to-core-link"
                  >
                    View Institutional Edge Core
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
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
