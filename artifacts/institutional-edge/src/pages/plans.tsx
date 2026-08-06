import { useEffect, useState } from "react";
import { Link } from "wouter";
import { BarChart2, CheckCircle, ArrowLeft, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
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
  const { toast } = useToast();
  const { data: products = [], isLoading: productsLoading } = useProducts();
  const { checkout, isLoading: checkoutLoading } = useCheckout();
  const [pricingUnlocked, setPricingUnlocked] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem("institutional-edge-application-status") === "approved";
  });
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

  useEffect(() => {
    const savedEmail = window.localStorage.getItem("institutional-edge-application-email");
    if (!savedEmail) return;

    const refreshStatus = async () => {
      try {
        const res = await fetch(`/api/waitlist/status?email=${encodeURIComponent(savedEmail)}`);
        const data = await res.json();
        if (data.status === "approved") {
          setApplicationStatus("approved");
          setPricingUnlocked(true);
          window.localStorage.setItem("institutional-edge-application-status", "approved");
        } else {
          setApplicationStatus(data.status === "pending" ? "pending" : "unknown");
          setPricingUnlocked(false);
          window.localStorage.setItem("institutional-edge-application-status", data.status === "pending" ? "pending" : "unknown");
        }
      } catch {
        setApplicationStatus("unknown");
      }
    };

    void refreshStatus();
  }, []);

  const findPriceByAmount = (amount: number) => {
    return products
      .flatMap((product) => product.prices)
      .find((price) => (price.unit_amount ?? 0) / 100 === amount);
  };

  const foundationPrice = findPriceByAmount(1999);
  const elitePrice = findPriceByAmount(4999);

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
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
      setIsSubmitted(true);
      setApplicationStatus("pending");
      setPricingUnlocked(false);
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
            href="/"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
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
                <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">Application</p>

                <div className="mb-6">
                  {pricingUnlocked ? (
                    <div className="space-y-3">
                      <div className="rounded-2xl border border-[hsl(43,74%,50%)] bg-[hsl(222,47%,9%)] p-4">
                        <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">Approved access</p>
                        <p className="mt-2 text-sm text-muted-foreground">Choose the program tier that matches your level of support and commitment.</p>
                      </div>

                      <div className="rounded-2xl border border-[hsl(217,32%,24%)] bg-[hsl(217,32%,13%)] p-4">
                        <div className="flex items-baseline gap-2">
                          <span className="font-display font-bold text-3xl text-foreground">$1,999</span>
                          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-primary">Foundation</span>
                        </div>
                        <p className="mt-3 text-sm text-muted-foreground">Good for people who want guidance.</p>
                        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />4 group sessions</li>
                          <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Personalized feedback</li>
                          <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Email or Discord support</li>
                          <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Access to the group program</li>
                          <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Moderate time commitment</li>
                        </ul>
                        <button
                          onClick={() => foundationPrice && checkout(foundationPrice.id, formData.email)}
                          disabled={productsLoading || checkoutLoading || !foundationPrice}
                          className="mt-4 w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {checkoutLoading ? (
                            <span className="inline-flex items-center justify-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Redirecting…</span>
                          ) : foundationPrice ? "Buy Foundation" : "Unavailable"}
                        </button>
                      </div>

                      <div className="rounded-2xl border border-[hsl(43,74%,66%,0.3)] bg-[hsl(43,74%,66%,0.08)] p-4">
                        <div className="flex items-baseline gap-2">
                          <span className="font-display font-bold text-3xl text-foreground">$4,999</span>
                          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-primary">Elite</span>
                        </div>
                        <p className="mt-3 text-sm text-muted-foreground">For people who want a premium, highly personalized experience.</p>
                        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />4+ 1-on-1 sessions with deeper support</li>
                          <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Deeply customized coaching and planning</li>
                          <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Priority support with fast response times</li>
                          <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Everything in the group program plus VIP benefits</li>
                          <li className="flex items-start gap-2"><CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Much higher time commitment</li>
                        </ul>
                        <button
                          onClick={() => elitePrice && checkout(elitePrice.id, formData.email)}
                          disabled={productsLoading || checkoutLoading || !elitePrice}
                          className="mt-4 w-full rounded-lg border border-[hsl(43,74%,66%,0.3)] px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-[hsl(43,74%,66%,0.12)] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {checkoutLoading ? (
                            <span className="inline-flex items-center justify-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Redirecting…</span>
                          ) : elitePrice ? "Buy Elite" : "Unavailable"}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-lg border border-[hsl(217,32%,20%)] bg-[hsl(222,47%,9%)] p-4">
                      <p className="text-xs font-medium uppercase tracking-widest text-primary mb-2">Pricing unlocks after review</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Submit your application first. Once it is reviewed, we’ll share the pricing and access details.
                      </p>
                    </div>
                  )}
                </div>

                {isSubmitted ? (
                  <div className="rounded-2xl border border-[hsl(43,74%,50%)] bg-[hsl(222,47%,9%)] p-5">
                    <div className="inline-flex items-center rounded-full border border-[hsl(43,74%,66%,0.25)] bg-[hsl(43,74%,66%,0.1)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
                      {applicationStatus === "approved" ? "Approved" : "Under Review"}
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                      {applicationStatus === "approved" ? "Your application is approved." : "Application received."}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      {applicationStatus === "approved"
                        ? "Your application has been approved. Pricing is now unlocked for you."
                        : "Your application is now being reviewed. We’ll follow up soon with the next steps and any additional information we need."}
                    </p>
                    <div className="mt-4 space-y-2 rounded-xl border border-[hsl(217,32%,20%)] bg-[hsl(217,32%,13%)] p-4 text-sm text-muted-foreground">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>Your submission is safely recorded.</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>We review each application carefully before moving forward.</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleWaitlistSubmit} className="space-y-3 mt-4">
                    <input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      className="w-full rounded-lg border border-[hsl(217,32%,24%)] bg-background px-3 py-2.5 text-sm text-foreground"
                      placeholder="Your name"
                    />
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      className="w-full rounded-lg border border-[hsl(217,32%,24%)] bg-background px-3 py-2.5 text-sm text-foreground"
                      placeholder="you@example.com"
                    />
                    <textarea
                      required
                      value={formData.tradingExperience}
                      onChange={(e) => setFormData((prev) => ({ ...prev, tradingExperience: e.target.value }))}
                      rows={3}
                      className="w-full rounded-lg border border-[hsl(217,32%,24%)] bg-background px-3 py-2.5 text-sm text-foreground"
                      placeholder="Describe your trading experience"
                    />
                    <textarea
                      required
                      value={formData.goals}
                      onChange={(e) => setFormData((prev) => ({ ...prev, goals: e.target.value }))}
                      rows={3}
                      className="w-full rounded-lg border border-[hsl(217,32%,24%)] bg-background px-3 py-2.5 text-sm text-foreground"
                      placeholder="What are you hoping to achieve?"
                    />
                    <textarea
                      required
                      value={formData.challenges}
                      onChange={(e) => setFormData((prev) => ({ ...prev, challenges: e.target.value }))}
                      rows={3}
                      className="w-full rounded-lg border border-[hsl(217,32%,24%)] bg-background px-3 py-2.5 text-sm text-foreground"
                      placeholder="What has been your biggest challenge?"
                    />
                    <textarea
                      required
                      value={formData.whyJoin}
                      onChange={(e) => setFormData((prev) => ({ ...prev, whyJoin: e.target.value }))}
                      rows={3}
                      className="w-full rounded-lg border border-[hsl(217,32%,24%)] bg-background px-3 py-2.5 text-sm text-foreground"
                      placeholder="Why do you want to join Institutional Edge?"
                    />
                    <button type="submit" disabled={isSubmitting} className="w-full py-3.5 rounded font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-all disabled:opacity-50">
                      {isSubmitting ? "Submitting…" : "Apply for the Waitlist"}
                    </button>
                  </form>
                )}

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
