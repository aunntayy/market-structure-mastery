import { Link } from "wouter";
import { BarChart2, ArrowLeft, CheckCircle } from "lucide-react";

const milestones = [
  { year: "Year 1", label: "Retail frustration", desc: "Years of losses following conventional retail indicators and signal groups." },
  { year: "Year 2", label: "SMC discovery", desc: "First exposure to Smart Money Concepts and structural liquidity trading." },
  { year: "Year 3", label: "Volume Profile added", desc: "Combined SMC with Volume Profile — the turning point that changed everything." },
  { year: "Today", label: "Institutional Edge Program", desc: "8 modules distilling everything into a structured, teachable framework." },
];

const principles = [
  "We teach institutional-style concepts — not insider knowledge, not hedge fund secrets.",
  "Risk management is the foundation. Protecting capital comes before chasing profits.",
  "Systematic, rule-based frameworks — not gut feelings or arbitrary entries.",
  "Honesty over hype. Trading is hard. We will never pretend otherwise.",
];

export default function Story() {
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

      <main>
        <section className="relative py-24 px-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,hsl(43,74%,66%,0.06),transparent)]" />
          <div className="relative max-w-3xl mx-auto text-center">
            <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">Our Story</p>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-foreground leading-tight mb-6">
              Built From
              <br />
              <span className="text-primary">Real Frustration.</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
              Institutional Edge Trading was not built by a hedge fund. It was built by a trader who spent years doing exactly what everyone else was doing — and losing.
            </p>
          </div>
        </section>

        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto space-y-10">
            <div className="space-y-4">
              <p className="text-xs text-primary font-medium tracking-widest uppercase">Where It Began</p>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground">
                The same education everyone gets. The same results.
              </h2>
              <div className="space-y-4 text-muted-foreground text-base leading-relaxed">
                <p>
                  For most retail traders, the journey starts the same way. You find YouTube tutorials about support and resistance. You buy courses on RSI divergences and MACD crossovers. You join Discord servers full of "analysts" posting charts with arrows and circles.
                </p>
                <p>
                  You lose money. You blame the market. You buy another course.
                </p>
                <p>
                  That was the experience that built this program. Not theory — years of firsthand frustration watching textbook setups fail in live markets, over and over again. The tools were wrong. Not because retail technical analysis is useless, but because it was designed to describe price after the fact — not to understand why it moves in the first place.
                </p>
              </div>
            </div>

            <div className="h-px bg-[hsl(217,32%,20%)]" />

            <div className="space-y-4">
              <p className="text-xs text-primary font-medium tracking-widest uppercase">The Turning Point</p>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground">
                What institutions actually do — and why it changes everything.
              </h2>
              <div className="space-y-4 text-muted-foreground text-base leading-relaxed">
                <p>
                  The shift happened when the question changed. Instead of asking "what does this chart pattern mean?" the question became: "where is the liquidity, and who is hunting it?"
                </p>
                <p>
                  Smart Money Concepts gave the structural framework — Break of Structure, Change of Character, premium and discount zones, internal and external liquidity. Price stopped being a random series of candles and started being a logical narrative of order flow.
                </p>
                <p>
                  Then Volume Profile was added to the toolkit. Suddenly, the <em>why</em> behind price acceptance and rejection became visible. High-volume nodes explaining where institutions had positioned. Low-volume gaps explaining why price moved through certain areas so fast. The two frameworks, combined, began to explain almost everything.
                </p>
                <p className="text-foreground font-medium">
                  That combination — SMC + Volume Profile — became the foundation of everything we teach.
                </p>
              </div>
            </div>

            <div className="h-px bg-[hsl(217,32%,20%)]" />

            <div className="space-y-4">
              <p className="text-xs text-primary font-medium tracking-widest uppercase">Why We Built This</p>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground">
                The gap nobody was filling.
              </h2>
              <div className="space-y-4 text-muted-foreground text-base leading-relaxed">
                <p>
                  SMC courses existed — but most taught patterns without explaining the institutional logic behind them. Volume Profile courses existed — but they were often taught in isolation, disconnected from structural context.
                </p>
                <p>
                  Nobody was teaching the two together in a structured, progressive curriculum that started from foundations and built toward real execution. Nobody was emphasizing risk management as the entry point — not an afterthought. Nobody was being honest about the psychology required to actually apply these concepts consistently.
                </p>
                <p>
                  So we built it. Eight modules. One complete framework. Starting with how markets work and ending with live breakdowns of real price action.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-6 bg-[hsl(222,47%,9%)]">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">The Timeline</p>
              <h2 className="font-display font-bold text-3xl text-foreground">From frustration to framework.</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {milestones.map((m, i) => (
                <div
                  key={i}
                  className="bg-[hsl(217,32%,14%)] border border-[hsl(217,32%,20%)] rounded-xl p-5 hover:border-[hsl(43,74%,66%,0.3)] transition-colors"
                >
                  <div className="inline-block bg-[hsl(43,74%,66%,0.1)] border border-[hsl(43,74%,66%,0.2)] rounded px-2 py-0.5 text-xs text-primary font-medium mb-3">
                    {m.year}
                  </div>
                  <h3 className="font-display font-semibold text-foreground text-base mb-2">{m.label}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">Our Principles</p>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2">
                What we stand for.
              </h2>
              <p className="text-muted-foreground">
                We are not a hedge fund. We do not have insider knowledge. We will never pretend otherwise. Here is what we actually believe:
              </p>
            </div>
            <div className="space-y-3">
              {principles.map((p, i) => (
                <div key={i} className="flex items-start gap-3 bg-[hsl(217,32%,14%)] border border-[hsl(217,32%,20%)] rounded-xl px-5 py-4">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" strokeWidth={2} />
                  <p className="text-foreground text-sm leading-relaxed">{p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-6 bg-[hsl(222,47%,9%)]">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">The Mission</p>
            <blockquote className="font-display font-bold text-2xl md:text-3xl text-foreground leading-tight mb-6">
              "Learn to understand how liquidity, positioning, and market participation influence price behavior — using institutional-style concepts and structured execution models."
            </blockquote>
            <p className="text-muted-foreground mb-8">
              That is what this program teaches. No noise, no hype, no get-rich-quick promises. Just a structured education built around the concepts that professional market participants actually use.
            </p>
            <Link
              href="/plans"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded font-semibold text-sm hover:bg-primary/90 transition-all"
            >
              View the Program
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-[hsl(217,32%,17%)] py-6 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs text-muted-foreground">
            Educational purposes only. Not financial advice. Trading involves significant risk of loss.
          </p>
        </div>
      </footer>
    </div>
  );
}
