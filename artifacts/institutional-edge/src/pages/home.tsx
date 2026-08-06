import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { motion, useInView } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import {
  BarChart2, BookOpen, Brain, Shield, Target, TrendingUp,
  ChevronDown, CheckCircle, ArrowRight, Menu, X, Mail, MessageSquare,
  Twitter, Youtube, Star, Loader2,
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
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "Program", href: "#program" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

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
          <button
            onClick={() => scrollTo("#waitlist")}
            className="text-sm bg-primary text-primary-foreground px-5 py-2 rounded font-semibold hover:bg-primary/90 transition-colors"
            data-testid="nav-cta"
          >
            Apply Now
          </button>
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
          <button
            onClick={() => { setMobileOpen(false); scrollTo("#waitlist"); }}
            className="text-sm bg-primary text-primary-foreground px-5 py-2.5 rounded font-semibold w-full"
            data-testid="mobile-nav-cta"
          >
            Apply for Waitlist
          </button>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const [formData, setFormData] = useState({ name: "", email: "", experience: "", notes: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to submit application");

      toast({ title: "Application received", description: data.message || "We’ll be in touch soon." });
      setFormData({ name: "", email: "", experience: "", notes: "" });
    } catch (err: any) {
      toast({ title: "Submission failed", description: err.message || "Please try again shortly." });
    } finally {
      setIsSubmitting(false);
    }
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
            onClick={() => scrollTo("#waitlist")}
            className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded font-semibold text-sm hover:bg-primary/90 transition-all hover:gap-3"
            data-testid="hero-cta-primary"
          >
            Apply for the Waitlist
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

const modules = [
  {
    number: "01",
    title: "Market Foundations",
    tags: ["Sessions", "Volatility", "Market Mechanics", "Risk Management"],
    desc: "Build your foundation before advanced concepts. Understand how price moves, why it moves, and the macro-structure of markets.",
  },
  {
    number: "02",
    title: "Market Structure — SMC Core",
    tags: ["BOS", "CHoCH", "Liquidity", "Premium & Discount"],
    desc: "The core of the Smart Money framework. Break of Structure, CHoCH, internal vs external liquidity, and reading price narrative.",
  },
  {
    number: "03",
    title: "Volume Profile",
    tags: ["POC", "HVN / LVN", "Value Area", "Session Profiles"],
    desc: "Where most SMC courses fall short. Use Volume Profile to validate setups and understand price acceptance and rejection.",
  },
  {
    number: "04",
    title: "SMC + Volume Profile Combined",
    tags: ["Liquidity Sweeps", "FVG Alignment", "Session Bias"],
    desc: "The real edge. Combine SMC with Volume Profile to build high-probability confluences most traders never see.",
  },
  {
    number: "05",
    title: "Execution Models",
    tags: ["Entry Timing", "Confirmation", "Trade Management", "Scaling"],
    desc: "When and how to enter. Confirmation models, session-based execution, and managing positions from entry to exit.",
  },
  {
    number: "06",
    title: "Risk Management",
    tags: ["Position Sizing", "Drawdown Control", "R:R"],
    desc: "What separates consistent traders from signal followers. Position sizing, drawdown rules, and how to protect your capital.",
  },
  {
    number: "07",
    title: "Psychology & Discipline",
    tags: ["Patience", "Bias Control", "Journaling", "Process Trading"],
    desc: "The overlooked edge. Build mental frameworks for staying consistent when markets push back.",
  },
  {
    number: "08",
    title: "Live Market Breakdowns",
    tags: ["Weekly Reviews", "Session Walkthroughs", "Chart Analysis"],
    desc: "Ongoing recorded examples and walkthroughs — real markets analyzed through the institutional lens.",
  },
];

function WhatYouLearn() {
  return (
    <section id="what-you-learn" className="py-28 px-6" data-testid="teach-section">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="text-center mb-16">
            <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">Curriculum</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
              8 Structured Modules
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A complete path from foundations to advanced institutional execution — built in a deliberate, logical order.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {modules.map((mod, i) => (
              <motion.div
                key={mod.number}
                variants={fadeUp}
                custom={i}
                className="group flex gap-5 bg-[hsl(217,32%,14%)] border border-[hsl(217,32%,20%)] rounded-xl p-5 hover:border-[hsl(43,74%,66%,0.3)] hover:bg-[hsl(217,32%,15%)] transition-all duration-300"
                data-testid={`teach-card-${i}`}
              >
                <div className="shrink-0 w-10 h-10 rounded-lg bg-[hsl(43,74%,66%,0.1)] border border-[hsl(43,74%,66%,0.2)] flex items-center justify-center font-display font-bold text-sm text-primary group-hover:bg-[hsl(43,74%,66%,0.15)] transition-colors">
                  {mod.number}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground text-base mb-1">{mod.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-2">{mod.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {mod.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[hsl(43,74%,66%,0.08)] border border-[hsl(43,74%,66%,0.15)] text-primary/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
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

function ApplicationSection({ onApplicationSubmitted }: { onApplicationSubmitted?: () => void }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    tradingExperience: "",
    goals: "",
    challenges: "",
    whyJoin: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem("institutional-edge-application-submitted") === "true";
  });
  const [applicationStatus, setApplicationStatus] = useState<"pending" | "approved" | "unknown">("unknown");
  const [applicationEmail, setApplicationEmail] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem("institutional-edge-application-email");
  });
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const refreshApplicationStatus = async (email: string) => {
    try {
      const res = await fetch(`/api/waitlist/status?email=${encodeURIComponent(email)}`);
      const data = await res.json();
      const nextStatus = data.status === "approved" ? "approved" : data.status === "pending" ? "pending" : "unknown";
      setApplicationStatus(nextStatus);
      if (typeof window !== "undefined") {
        window.localStorage.setItem("institutional-edge-application-status", nextStatus);
      }
    } catch {
      setApplicationStatus("unknown");
      if (typeof window !== "undefined") {
        window.localStorage.setItem("institutional-edge-application-status", "unknown");
      }
    }
  };

  useEffect(() => {
    const savedEmail = window.localStorage.getItem("institutional-edge-application-email");
    if (!savedEmail) return;

    setApplicationEmail(savedEmail);
    setIsSubmitted(true);
    void refreshApplicationStatus(savedEmail);
  }, []);

  useEffect(() => {
    if (!applicationEmail) return;

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        void refreshApplicationStatus(applicationEmail);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("focus", handleVisibility);

    if (applicationStatus === "pending") {
      const interval = window.setInterval(() => {
        void refreshApplicationStatus(applicationEmail);
      }, 5000);
      return () => {
        window.clearInterval(interval);
        document.removeEventListener("visibilitychange", handleVisibility);
        window.removeEventListener("focus", handleVisibility);
      };
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("focus", handleVisibility);
    };
  }, [applicationEmail, applicationStatus]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const text = await res.text();
      let data: any = {};
      if (text) {
        try {
          data = JSON.parse(text);
        } catch {
          data = { error: text };
        }
      }

      if (!res.ok) throw new Error(data.error || "Unable to submit application");

      toast({ title: "Application received", description: data.message || "We’ll be in touch soon." });
      const submittedEmail = formData.email.trim();
      setApplicationEmail(submittedEmail);
      setApplicationStatus("pending");
      setIsSubmitted(true);
      onApplicationSubmitted?.();
      if (typeof window !== "undefined") {
        window.localStorage.setItem("institutional-edge-application-submitted", "true");
        window.localStorage.setItem("institutional-edge-application-email", submittedEmail);
        window.localStorage.setItem("institutional-edge-application-status", "pending");
      }
      setFormData({
        name: "",
        email: "",
        tradingExperience: "",
        goals: "",
        challenges: "",
        whyJoin: "",
      });
    } catch (err: any) {
      toast({ title: "Submission failed", description: err.message || "Please try again shortly." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="waitlist" className="py-24 px-6 bg-[hsl(222,47%,9%)]" data-testid="waitlist-section">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 items-start">
            <motion.div variants={fadeUp} className="space-y-6">
              <p className="text-xs text-primary font-medium tracking-widest uppercase">Application</p>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground leading-tight">
                Apply with intention.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                This is not a generic waitlist. We want to understand your current level, your goals, and the problems you are trying to solve so we can make sure the program fits your path.
              </p>
              <div className="space-y-3">
                {[
                  "Share your current trading experience and your current stage of development.",
                  "Tell us what you are trying to achieve and what outcomes you want to create.",
                  "Describe the biggest obstacles you are facing so we can tailor the right support.",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-lg border border-[hsl(217,32%,20%)] bg-[hsl(217,32%,13%)] px-4 py-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 shrink-0" strokeWidth={2} />
                    <p className="text-sm text-muted-foreground leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="rounded-2xl border border-[hsl(43,74%,40%)] bg-[hsl(217,32%,13%)] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_20px_80px_rgba(0,0,0,0.35)]">
              <div className="mb-6">
                <p className="text-xs text-primary font-medium tracking-widest uppercase mb-2">Premium Application</p>
                <p className="text-sm text-muted-foreground">A thoughtful application for serious traders.</p>
              </div>

              {isSubmitted ? (
                <div className="rounded-2xl border border-[hsl(43,74%,50%)] bg-[hsl(222,47%,9%)] p-6">
                  <div className="inline-flex items-center rounded-full border border-[hsl(43,74%,66%,0.25)] bg-[hsl(43,74%,66%,0.1)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
                    {applicationStatus === "approved" ? "Approved" : "Under Review"}
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-foreground">
                    {applicationStatus === "approved" ? "Your application is approved." : "Your application is in motion."}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {applicationStatus === "approved"
                      ? "Your application has been approved. You can continue to the pricing page and choose your program tier."
                      : "We’ve received your submission and it is now being reviewed. We’ll reach out soon with the next steps and any follow-up questions."}
                  </p>
                  <div className="mt-5 space-y-3 rounded-xl border border-[hsl(217,32%,20%)] bg-[hsl(217,32%,13%)] p-4 text-sm text-muted-foreground">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>Your application has been safely received.</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>We review each applicant individually to ensure fit and alignment.</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>Expect a follow-up from us shortly with the next step.</span>
                    </div>
                  </div>
                  {applicationStatus === "approved" && (
                    <button
                      onClick={() => setLocation("/plans")}
                      className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
                    >
                      Continue to plans
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="space-y-2 text-sm text-foreground">
                      <span className="font-medium">Name</span>
                      <input
                        required
                        value={formData.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        className="w-full rounded-lg border border-[hsl(217,32%,24%)] bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                        placeholder="Your name"
                      />
                    </label>
                    <label className="space-y-2 text-sm text-foreground">
                      <span className="font-medium">Email</span>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        className="w-full rounded-lg border border-[hsl(217,32%,24%)] bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                        placeholder="you@example.com"
                      />
                    </label>
                  </div>

                  <label className="space-y-2 text-sm text-foreground">
                    <span className="font-medium">Trading experience</span>
                    <textarea
                      required
                      rows={3}
                      value={formData.tradingExperience}
                      onChange={(e) => updateField("tradingExperience", e.target.value)}
                      className="w-full rounded-lg border border-[hsl(217,32%,24%)] bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                      placeholder="What have you traded before? What systems or approaches have you used?"
                    />
                  </label>

                  <label className="space-y-2 text-sm text-foreground">
                    <span className="font-medium">Goals</span>
                    <textarea
                      required
                      rows={3}
                      value={formData.goals}
                      onChange={(e) => updateField("goals", e.target.value)}
                      className="w-full rounded-lg border border-[hsl(217,32%,24%)] bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                      placeholder="What are you trying to accomplish over the next 6–12 months?"
                    />
                  </label>

                  <label className="space-y-2 text-sm text-foreground">
                    <span className="font-medium">Biggest challenges</span>
                    <textarea
                      required
                      rows={3}
                      value={formData.challenges}
                      onChange={(e) => updateField("challenges", e.target.value)}
                      className="w-full rounded-lg border border-[hsl(217,32%,24%)] bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                      placeholder="What has held you back most — consistency, risk, execution, discipline, or something else?"
                    />
                  </label>

                  <label className="space-y-2 text-sm text-foreground">
                    <span className="font-medium">Why you want to join</span>
                    <textarea
                      required
                      rows={3}
                      value={formData.whyJoin}
                      onChange={(e) => updateField("whyJoin", e.target.value)}
                      className="w-full rounded-lg border border-[hsl(217,32%,24%)] bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
                      placeholder="What makes this the right next step for you right now?"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting…
                      </>
                    ) : (
                      <>
                        Apply for the Waitlist
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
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
              { label: "Program", href: "#program" },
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

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/story" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Our Story</Link>
            <Link href="/testimonials" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Testimonials</Link>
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
  const [, setLocation] = useLocation();

  const handleApplicationSubmitted = () => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("institutional-edge-application-submitted", "true");
    }
    setLocation("/plans");
  };

  return (
    <div className="min-h-screen bg-background text-foreground" data-testid="home-page">
      <Navbar />
      <Hero />
      <WhatYouLearn />
      <WhoItsFor />
      <ApplicationSection onApplicationSubmitted={handleApplicationSubmitted} />
      <About />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
