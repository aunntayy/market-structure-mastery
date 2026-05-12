import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { CheckCircle, ArrowLeft, BarChart2, Shield } from "lucide-react";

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
  "Everything in Elite Trader Mentorship",
  "1-on-1 private strategy sessions",
  "Institutional-level trade analysis",
  "Custom trading plan development",
  "Priority mentor access (response within 24h)",
  "Exclusive Institutional Circle Discord",
  "Access to proprietary setups and models",
  "Portfolio review & capital scaling guidance",
];

const criteria = [
  "Completed at least one lower-tier membership",
  "Demonstrated consistent trading discipline",
  "Clear goals for capital growth and risk management",
  "Commitment to the program's learning standards",
];

export default function TierInstitutional() {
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
              <Shield className="w-3.5 h-3.5 text-primary" strokeWidth={2} />
              <span className="text-xs font-medium tracking-widest uppercase text-primary">Tier 4 — By Application</span>
            </div>
            <h1 className="font-display font-bold text-5xl md:text-6xl text-foreground mb-4 leading-tight">
              Institutional Circle
            </h1>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="font-display font-bold text-2xl text-primary">Application Only</span>
              <span className="text-muted-foreground text-base ml-2">— Pricing discussed after review</span>
            </div>
            <div className="h-px bg-[hsl(217,32%,20%)] mb-10" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3 space-y-10">
              <motion.div variants={fadeUp}>
                <h2 className="font-display font-semibold text-xl text-foreground mb-4">About This Membership</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Institutional Circle is the highest level of access within Institutional Edge Trading. This is a private, application-only membership reserved for traders who are committed to trading at an institutional level with real accountability and a serious long-term approach.
                  </p>
                  <p>
                    Members of the Institutional Circle receive deeply personalized guidance, including custom trading plan development, 1-on-1 private strategy sessions, and priority access to the lead mentor. This tier is built for traders who are not just learning — they are building.
                  </p>
                  <p>
                    Spots in this circle are extremely limited and are reviewed on an individual basis. Applicants must demonstrate a track record of discipline and a genuine commitment to long-term development.
                  </p>
                </div>
              </motion.div>

              <motion.div variants={fadeUp}>
                <h2 className="font-display font-semibold text-xl text-foreground mb-5">What's Included</h2>
                <div className="space-y-3">
                  {included.map((item, i) => (
                    <div key={i} className="flex items-start gap-3" data-testid={`institutional-include-${i}`}>
                      <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" strokeWidth={2} />
                      <span className="text-foreground text-sm leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp}>
                <h2 className="font-display font-semibold text-xl text-foreground mb-5">Application Criteria</h2>
                <div className="space-y-2">
                  {criteria.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 bg-[hsl(43,40%,10%)] border border-[hsl(43,74%,40%,0.3)] rounded-lg px-4 py-3" data-testid={`institutional-criteria-${i}`}>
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
                data-testid="institutional-cta-card"
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />

                <h3 className="font-display font-bold text-foreground text-lg mb-1">Institutional Circle</h3>
                <p className="text-xs text-muted-foreground mb-6">Tier 4 — Application Only</p>

                <div className="mb-8 bg-[hsl(222,47%,11%)] border border-[hsl(217,32%,20%)] rounded-lg p-5 text-center">
                  <Shield className="w-8 h-8 text-primary mx-auto mb-2" strokeWidth={1.5} />
                  <p className="text-sm text-muted-foreground">
                    This membership is offered by invitation or application only.
                    Pricing is discussed after your application is reviewed.
                  </p>
                </div>

                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); window.location.href = "/#contact"; }}
                  className="w-full py-3.5 rounded bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm transition-colors mb-3 flex items-center justify-center"
                  data-testid="institutional-apply-btn"
                >
                  Apply for Access
                </a>

                <p className="text-xs text-muted-foreground text-center">
                  Applications are reviewed within 48 hours.
                </p>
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
