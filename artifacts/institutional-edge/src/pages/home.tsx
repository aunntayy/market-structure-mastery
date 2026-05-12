import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { motion, useInView } from "framer-motion";
import { useUser, Show } from "@clerk/react";
import {
  BarChart2, BookOpen, Brain, Shield, Target, TrendingUp,
  ChevronDown, CheckCircle, ArrowRight, Menu, X, Mail, MessageSquare,
  Twitter, Youtube, Star, LogIn, LayoutDashboard
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? "visible" : "hidden"} className={className}>
      {children}
    </motion.div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isLoaded } = useUser();
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "Memberships", href: "#pricing" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const initials = user
    ? ((user.firstName?.[0] ?? "") + (user.lastName?.[0] ?? "")).toUpperCase() || user.username?.[0]?.toUpperCase() || "U"
    : "";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[hsl(222,47%,9%)] border-b border-[hsl(217,32%,17%)] shadow-xl" : "bg-transparent"
      }`}
      data-testid="navbar"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <button onClick={() => scrollTo("#hero")} className="flex items-center gap-2 group" data-testid="logo-link">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
            <BarChart2 className="w-4 h-4 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <span className="font-display font-bold text-foreground tracking-tight text-sm">
            Institutional<span className="text-primary">Edge</span>
          </span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors tracking-wide"
              data-testid={`nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </button>
          ))}
          {isLoaded && (
            <>
              <Show when="signed-out">
                <Link
                  href="/sign-in"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
                  data-testid="nav-sign-in"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Sign In
                </Link>
                <button
                  onClick={() => scrollTo("#pricing")}
                  className="text-sm bg-primary text-primary-foreground px-5 py-2 rounded font-semibold hover:bg-primary/90 transition-colors"
                  data-testid="nav-cta"
                >
                  Join Now
                </button>
              </Show>
              <Show when="signed-in">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="nav-dashboard"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 bg-[hsl(217,32%,17%)] border border-[hsl(217,32%,28%)] hover:border-primary/40 px-3 py-1.5 rounded-full transition-colors"
                  data-testid="nav-user-avatar"
                >
                  <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <span className="text-primary font-semibold text-[10px]">{initials}</span>
                  </div>
                  <span className="text-sm text-foreground">{user?.firstName ?? user?.username ?? "Account"}</span>
                </Link>
              </Show>
            </>
          )}
        </div>

        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)} data-testid="mobile-menu-toggle">
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <div
        className={`md:hidden bg-[hsl(222,47%,9%)] border-b border-[hsl(217,32%,17%)] overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        data-testid="mobile-menu"
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
              data-testid={`mobile-nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </button>
          ))}
          {isLoaded && (
            <>
              <Show when="signed-out">
                <Link
                  href="/sign-in"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                  onClick={() => setMobileOpen(false)}
                  data-testid="mobile-nav-sign-in"
                >
                  <LogIn className="w-4 h-4" />
                  Sign In
                </Link>
                <button
                  onClick={() => scrollTo("#pricing")}
                  className="text-sm bg-primary text-primary-foreground px-5 py-2.5 rounded font-semibold w-full"
                  data-testid="mobile-nav-cta"
                >
                  Join Now
                </button>
              </Show>
              <Show when="signed-in">
                <Link
                  href="/dashboard"
                  className="text-sm bg-primary text-primary-foreground px-5 py-2.5 rounded font-semibold w-full flex items-center justify-center gap-2"
                  onClick={() => setMobileOpen(false)}
                  data-testid="mobile-nav-dashboard"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  My Dashboard
                </Link>
              </Show>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      data-testid="hero-section"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,hsl(43,74%,66%,0.08),transparent)]" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-[hsl(43,74%,66%,0.1)] border border-[hsl(43,74%,66%,0.25)] rounded-full px-4 py-1.5 mb-8"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-xs text-primary font-medium tracking-widest uppercase">Institutional-Grade Education</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-bold text-5xl md:text-7xl text-foreground leading-[1.05] tracking-tight mb-6"
        >
          Trade Like the
          <br />
          <span className="text-primary">Institutions Do.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Structured education and risk management frameworks built for traders who want to understand the market the way professional institutions do. No noise. No signals. Just real concepts.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => scrollTo("#pricing")}
            className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded font-semibold text-sm hover:bg-primary/90 transition-all hover:gap-3"
            data-testid="hero-cta-primary"
          >
            View Memberships
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <button
            onClick={() => scrollTo("#what-you-learn")}
            className="inline-flex items-center gap-2 border border-[hsl(217,32%,27%)] text-foreground px-8 py-3.5 rounded font-semibold text-sm hover:border-[hsl(217,32%,40%)] hover:bg-[hsl(217,32%,17%,0.4)] transition-all"
            data-testid="hero-cta-secondary"
          >
            Learn More
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 flex flex-col items-center"
        >
          <button onClick={() => scrollTo("#what-you-learn")} className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <span className="text-xs tracking-widest uppercase">Explore</span>
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}

const teachItems = [
  { icon: TrendingUp, title: "Market Structure", desc: "Understand how price moves — highs, lows, shifts in structure, and what they mean for your bias." },
  { icon: Target, title: "Liquidity Concepts", desc: "Identify where stop hunts happen, how institutional orders are filled, and how to position around key liquidity pools." },
  { icon: Shield, title: "Risk Management", desc: "Protect your capital with proven position sizing, drawdown rules, and risk-to-reward frameworks used by professionals." },
  { icon: Brain, title: "Trade Psychology", desc: "Build the mental discipline required to stay consistent. Learn how to manage emotional reactions to wins and losses." },
  { icon: BarChart2, title: "Execution Models", desc: "Entry triggers, confirmation signals, and order management strategies built around institutional price behavior." },
  { icon: BookOpen, title: "Trade Reviews", desc: "Detailed breakdowns of real setups — what worked, what didn't, and why. Learn from active market analysis." },
];

function WhatYouLearn() {
  return (
    <section id="what-you-learn" className="py-28 px-6" data-testid="teach-section">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="text-center mb-16">
            <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">Curriculum</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
              What You Will Learn
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A structured path from foundational concepts to advanced institutional frameworks — everything in a logical, systematic order.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {teachItems.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                custom={i}
                className="group bg-[hsl(217,32%,14%)] border border-[hsl(217,32%,20%)] rounded-xl p-6 hover:border-[hsl(43,74%,66%,0.3)] hover:bg-[hsl(217,32%,15%)] transition-all duration-300"
                data-testid={`teach-card-${i}`}
              >
                <div className="w-10 h-10 rounded-lg bg-[hsl(43,74%,66%,0.1)] border border-[hsl(43,74%,66%,0.2)] flex items-center justify-center mb-4 group-hover:bg-[hsl(43,74%,66%,0.15)] transition-colors">
                  <item.icon className="w-5 h-5 text-primary" strokeWidth={1.75} />
                </div>
                <h3 className="font-display font-semibold text-foreground text-base mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

const whoItems = [
  "Beginners who want a structured, step-by-step path into professional trading concepts",
  "Traders struggling with consistency who need a systematic framework to follow",
  "Traders looking to understand institutional order flow, liquidity, and smart money concepts",
  "Individuals preparing for funded account evaluations (FTMO, The Funded Trader, etc.)",
];

function WhoItsFor() {
  return (
    <section className="py-24 px-6 bg-[hsl(222,47%,9%)]" data-testid="who-section">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="text-center mb-14">
            <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">Who We Serve</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
              Built for Serious Traders
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Whether you are just starting out or rebuilding after losses — if you want to trade with a real edge, this is for you.
            </p>
          </motion.div>

          <div className="space-y-3">
            {whoItems.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="flex items-start gap-4 bg-[hsl(217,32%,14%)] border border-[hsl(217,32%,20%)] rounded-xl px-6 py-5"
                data-testid={`who-item-${i}`}
              >
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" strokeWidth={2} />
                <p className="text-foreground text-sm leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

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

function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "lifetime">("monthly");

  return (
    <section id="pricing" className="py-28 px-6" data-testid="pricing-section">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="text-center mb-12">
            <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">Memberships</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
              Choose Your Level
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Start where you are. Upgrade when you are ready. Every tier is designed to give you exactly what you need at that stage.
            </p>

            <div className="inline-flex items-center bg-[hsl(217,32%,14%)] border border-[hsl(217,32%,20%)] rounded-lg p-1">
              <button
                onClick={() => setBilling("monthly")}
                className={`px-5 py-2 rounded text-sm font-medium transition-all ${
                  billing === "monthly" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
                data-testid="billing-monthly"
              >
                Monthly
              </button>
              <button
                onClick={() => setBilling("lifetime")}
                className={`px-5 py-2 rounded text-sm font-medium transition-all ${
                  billing === "lifetime" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
                data-testid="billing-lifetime"
              >
                One-Time
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {tiers.map((tier, i) => (
              <motion.div
                key={tier.tier}
                variants={fadeUp}
                custom={i}
                className={`relative rounded-xl border flex flex-col ${
                  tier.featured
                    ? "bg-[hsl(43,40%,12%)] border-[hsl(43,74%,40%)] ring-1 ring-[hsl(43,74%,66%,0.3)] scale-[1.02]"
                    : "bg-[hsl(217,32%,13%)] border-[hsl(217,32%,20%)] hover:border-[hsl(217,32%,30%)]"
                } transition-all duration-300 overflow-hidden`}
                data-testid={`tier-card-${i}`}
              >
                {tier.featured && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[hsl(43,74%,66%)] to-transparent" />
                )}

                <div className="p-6 flex flex-col flex-1">
                  <div className="mb-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium tracking-widest uppercase" style={{ color: tier.accentColor }}>{tier.badge}</span>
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
                          <span className="font-display font-bold text-4xl text-foreground">
                            {billing === "monthly" ? tier.monthly : (tier.oneTime || tier.monthly)}
                          </span>
                          <span className="text-muted-foreground text-sm">
                            {billing === "monthly" ? "/mo" : (tier.oneTime ? " one-time" : "/mo")}
                          </span>
                        </div>
                        {billing === "monthly" && tier.oneTime && (
                          <p className="text-xs text-muted-foreground mt-1">or {tier.oneTime} for lifetime access</p>
                        )}
                        {billing === "monthly" && !tier.oneTime && (
                          <p className="text-xs text-muted-foreground mt-1">Monthly only</p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2.5 mb-6 flex-1">
                    {tier.includes.map((item, j) => (
                      <div key={j} className="flex items-start gap-2.5" data-testid={`tier-${i}-feature-${j}`}>
                        <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: tier.accentColor }} strokeWidth={2} />
                        <span className="text-sm text-muted-foreground">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <button
                      className={`w-full py-3 rounded font-semibold text-sm transition-all ${
                        tier.featured
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : "border border-[hsl(217,32%,28%)] text-foreground hover:border-[hsl(217,32%,40%)] hover:bg-[hsl(217,32%,20%)]"
                      }`}
                      data-testid={`tier-cta-${i}`}
                    >
                      {tier.cta}
                    </button>
                    {tier.href && (
                      <Link
                        href={tier.href}
                        className="flex items-center justify-center gap-1.5 w-full py-2 text-xs font-medium transition-colors hover:text-foreground"
                        style={{ color: tier.accentColor }}
                        data-testid={`tier-learn-more-${i}`}
                      >
                        Learn More
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p variants={fadeUp} className="text-center text-xs text-muted-foreground mt-8">
            Cancel monthly plans at any time. One-time payments include lifetime access.
          </motion.p>
        </AnimatedSection>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[hsl(222,47%,9%)]" data-testid="about-section">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeUp}>
              <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">About</p>
              <h2 className="font-display font-bold text-4xl text-foreground mb-6 leading-tight">
                Built to Bridge the Gap.
              </h2>
              <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
                <p>
                  Institutional Edge Trading was built to bridge the gap between retail and institutional trading. Our mission is to give every trader access to the same concepts and frameworks used by professional market participants — structured, systematic, and built for consistency.
                </p>
                <p>
                  Most retail traders lose not because markets are unfair, but because they are playing by the wrong rules. Institutional players do not trade support and resistance lines or RSI crosses. They trade liquidity, order flow, and market structure — and that is exactly what we teach.
                </p>
                <p className="font-medium text-foreground">
                  No noise, no hype. Just education that actually works.
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-4">
              {[
                { label: "Trading Philosophy", value: "Institutional concepts, retail-accessible teaching" },
                { label: "Approach", value: "Systematic, rule-based frameworks — not guesswork" },
                { label: "Focus", value: "Risk-first. Protect capital before chasing profits" },
                { label: "Community", value: "A focused Discord where traders hold each other accountable" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="border border-[hsl(217,32%,20%)] rounded-lg p-4 bg-[hsl(217,32%,13%)]"
                  data-testid={`about-item-${i}`}
                >
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{item.label}</p>
                  <p className="text-sm text-foreground font-medium">{item.value}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Is this beginner friendly?",
    a: "Yes. Tier 1 is specifically designed for beginners. We provide a structured, step-by-step path from foundational concepts before advancing to more complex institutional frameworks.",
  },
  {
    q: "Is this a signals service?",
    a: "No. We do not give signals. We teach you how to read the market and make your own informed decisions. Our goal is to make you an independent, self-sufficient trader.",
  },
  {
    q: "How long do I get access?",
    a: "Monthly plans give you access for as long as your subscription is active. One-time payments include lifetime access to all current and future content in that tier.",
  },
  {
    q: "What platform or broker do you recommend?",
    a: "We teach concepts that work across any broker or platform. We discuss commonly used platforms in the community, but the concepts translate universally.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Monthly subscriptions can be cancelled at any time with no penalties or hidden fees. You will retain access until the end of the billing cycle.",
  },
  {
    q: "What makes this different from other trading courses?",
    a: "We teach actual institutional concepts — order flow, liquidity sweeps, fair value gaps, and market structure shifts — not retail indicators or lagging signals. The framework is the same one professional traders use.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 px-6" data-testid="faq-section">
      <div className="max-w-3xl mx-auto">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="text-center mb-14">
            <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">FAQ</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
              Common Questions
            </h2>
            <p className="text-muted-foreground">
              Everything you need to know before joining.
            </p>
          </motion.div>

          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="border border-[hsl(217,32%,20%)] rounded-xl overflow-hidden bg-[hsl(217,32%,13%)]"
                data-testid={`faq-item-${i}`}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-[hsl(217,32%,15%)] transition-colors"
                  data-testid={`faq-toggle-${i}`}
                >
                  <span className="font-medium text-foreground text-sm pr-4">{faq.q}</span>
                  <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.2 }} className="shrink-0">
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  </motion.div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-250 ${
                    open === i ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-[hsl(222,47%,9%)]" data-testid="contact-section">
      <div className="max-w-3xl mx-auto text-center">
        <AnimatedSection>
          <motion.div variants={fadeUp}>
            <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">Contact</p>
            <h2 className="font-display font-bold text-4xl text-foreground mb-4">Get in Touch</h2>
            <p className="text-muted-foreground mb-10">
              Have questions before joining? Reach out. We respond to every message.
            </p>
          </motion.div>

          <motion.div variants={stagger} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              variants={fadeUp}
              href="mailto:institutionaledgetrading@gmail.com"
              className="group flex items-center gap-3 bg-[hsl(217,32%,14%)] border border-[hsl(217,32%,22%)] hover:border-[hsl(217,32%,32%)] rounded-xl px-6 py-4 transition-all"
              data-testid="contact-email"
            >
              <Mail className="w-5 h-5 text-primary" />
              <div className="text-left">
                <p className="text-xs text-muted-foreground mb-0.5">Email</p>
                <p className="text-sm text-foreground font-medium">institutionaledgetrading@gmail.com</p>
              </div>
            </motion.a>

            <motion.a
              variants={fadeUp}
              href="#"
              className="group flex items-center gap-3 bg-[hsl(217,32%,14%)] border border-[hsl(217,32%,22%)] hover:border-[hsl(217,32%,32%)] rounded-xl px-6 py-4 transition-all"
              data-testid="contact-discord"
            >
              <MessageSquare className="w-5 h-5 text-primary" />
              <div className="text-left">
                <p className="text-xs text-muted-foreground mb-0.5">Discord</p>
                <p className="text-sm text-foreground font-medium">Join Our Community</p>
              </div>
            </motion.a>
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 mt-8">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="social-twitter">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="social-youtube">
              <Youtube className="w-5 h-5" />
            </a>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Footer() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[hsl(217,32%,17%)] py-12 px-6" data-testid="footer">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-primary flex items-center justify-center">
              <BarChart2 className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <span className="font-display font-bold text-sm text-foreground">
              Institutional<span className="text-primary">Edge</span> Trading
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {[
              { label: "Home", href: "#hero" },
              { label: "Memberships", href: "#pricing" },
              { label: "About", href: "#about" },
              { label: "Contact", href: "#contact" },
            ].map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                data-testid={`footer-nav-${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link href="/disclaimer" className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-disclaimer">Disclaimer</Link>
            <Link href="/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-terms">Terms</Link>
            <Link href="/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-privacy">Privacy</Link>
          </div>
        </div>

        <div className="border-t border-[hsl(217,32%,17%)] pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            Educational purposes only. Not financial advice. Trading involves significant risk of loss.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            &copy; {new Date().getFullYear()} Institutional Edge Trading. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground" data-testid="home-page">
      <Navbar />
      <Hero />
      <WhatYouLearn />
      <WhoItsFor />
      <Pricing />
      <About />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
