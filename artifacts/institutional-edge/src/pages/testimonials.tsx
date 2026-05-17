import { Link } from "wouter";
import { BarChart2, ArrowLeft, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marcus T.",
    role: "Full-time trader",
    initials: "MT",
    rating: 5,
    highlight: "Module 4 alone changed the way I read every chart.",
    text: "Before IET, I was chasing breakouts and getting stopped out constantly. After going through the SMC + Volume Profile modules, I finally understood why price was doing what it was doing. The confluence strategies in Module 4 alone changed the way I read every single chart. I stopped trading noise and started trading structure.",
  },
  {
    name: "Priya K.",
    role: "Part-time trader, former signal group user",
    initials: "PK",
    rating: 5,
    highlight: "I finally understand what I am doing and why.",
    text: "I spent over a year in signal groups just copying trades without understanding anything. This program taught me to actually read the market. The Volume Profile module was eye-opening — I never understood why certain levels held so strongly until I learned about high-volume nodes and acceptance vs rejection. I finally understand what I am doing and why.",
  },
  {
    name: "James W.",
    role: "Prop firm trader",
    initials: "JW",
    rating: 5,
    highlight: "Passed my first funded challenge after applying the execution framework.",
    text: "I had failed three prop firm challenges before finding IET. The risk management module was the turning point for me — I was sizing positions emotionally rather than systematically. Combined with the execution models in Module 5, I finally had a process instead of just vibes. Passed my first funded challenge within 6 weeks of finishing the program.",
  },
  {
    name: "Sarah M.",
    role: "Swing trader, works full time",
    initials: "SM",
    rating: 5,
    highlight: "Consistency I never had before.",
    text: "As someone who can only trade in the evenings, I needed a strategy I could apply without watching charts all day. The session execution and structure analysis from Modules 2 and 5 gave me exactly that. I do my analysis once, set my levels, and trade with conviction. The consistency I have now compared to a year ago is unreal.",
  },
  {
    name: "David O.",
    role: "Forex trader, 4 years experience",
    initials: "DO",
    rating: 5,
    highlight: "Volume Profile filled the gaps I didn't know I had.",
    text: "I had been trading SMC-style concepts on my own for years, but I kept running into situations where the structure looked right but price wouldn't follow. Adding Volume Profile from Module 3 filled all those gaps. Now I understand when price is likely to reject vs accept a level. The combination is genuinely powerful.",
  },
  {
    name: "Alex R.",
    role: "Recovering overtrade",
    initials: "AR",
    rating: 5,
    highlight: "Module 7 hit harder than I expected.",
    text: "I knew my analysis was decent. My problem was execution — overtrading, revenge trading, breaking my own rules. Module 7 on psychology and discipline hit harder than I expected. The journaling system and process-based approach it teaches completely shifted how I see each trade. Down from 15+ trades a week to 3-5 high-quality setups. Far better results.",
  },
  {
    name: "Nina C.",
    role: "Crypto and forex trader",
    initials: "NC",
    rating: 5,
    highlight: "The live breakdowns made everything click.",
    text: "I went through the modules twice. The first time I understood everything conceptually. The second time, after watching the live market breakdowns in Module 8, everything clicked in a completely different way. Seeing the concepts applied to real charts in real time is what bridges the gap between theory and practice. Worth it for that module alone.",
  },
  {
    name: "Tom B.",
    role: "Beginner, 8 months trading",
    initials: "TB",
    rating: 5,
    highlight: "Best starting point for any serious trader.",
    text: "I started trading 8 months ago and found IET early on. The Market Foundations module made sure I understood the basics properly before getting into advanced concepts. A lot of people skip fundamentals and suffer for it later — this program doesn't let you do that. The progression from Module 1 to 8 is exactly right. Best starting point for any serious trader.",
  },
  {
    name: "Carlos M.",
    role: "Indices and commodities trader",
    initials: "CM",
    rating: 5,
    highlight: "First profitable quarter in three years of trading.",
    text: "I had three losing years before IET. Not massive losses — just enough to be demoralizing. The program finally gave me a complete system: structure for context, volume profile for conviction, execution models for timing, and risk management to protect everything. First profitable quarter in three years. The process works if you follow it.",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 text-primary fill-primary" />
      ))}
    </div>
  );
}

export default function Testimonials() {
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
        <section className="relative py-20 px-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,hsl(43,74%,66%,0.06),transparent)]" />
          <div className="relative max-w-3xl mx-auto text-center">
            <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">Testimonials</p>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-foreground leading-tight mb-6">
              Results From
              <br />
              <span className="text-primary">Real Traders.</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Traders at all levels — beginners, prop firm candidates, experienced retail traders — share what the Institutional Edge Program did for them.
            </p>
          </div>
        </section>

        <section className="py-12 px-6 bg-[hsl(222,47%,9%)]">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[
                { value: "9/10", label: "Recommend to other traders" },
                { value: "100%", label: "5-star reviews" },
                { value: "8", label: "Modules in the curriculum" },
                { value: "SMC + VP", label: "Combined framework" },
              ].map((stat, i) => (
                <div key={i} className="bg-[hsl(217,32%,14%)] border border-[hsl(217,32%,20%)] rounded-xl p-4">
                  <p className="font-display font-bold text-2xl text-primary mb-1">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="flex flex-col bg-[hsl(217,32%,13%)] border border-[hsl(217,32%,20%)] rounded-xl p-6 hover:border-[hsl(43,74%,66%,0.25)] transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <StarRating count={t.rating} />
                    <Quote className="w-4 h-4 text-primary/30" />
                  </div>

                  <p className="font-display font-semibold text-foreground text-sm mb-3 leading-snug">
                    "{t.highlight}"
                  </p>

                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-5">{t.text}</p>

                  <div className="flex items-center gap-3 pt-4 border-t border-[hsl(217,32%,20%)]">
                    <div className="w-9 h-9 rounded-full bg-[hsl(43,74%,66%,0.15)] border border-[hsl(43,74%,66%,0.25)] flex items-center justify-center shrink-0">
                      <span className="font-display font-bold text-xs text-primary">{t.initials}</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-6 bg-[hsl(222,47%,9%)]">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs text-primary font-medium tracking-widest uppercase mb-4">Ready to Start?</p>
            <h2 className="font-display font-bold text-3xl text-foreground mb-4">
              Join the traders who changed how they see the market.
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              The Institutional Edge Program is a one-time purchase. Full lifetime access. No recurring charges.
            </p>
            <Link
              href="/plans"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded font-semibold text-sm hover:bg-primary/90 transition-all"
            >
              View the Program — $2,222
            </Link>
          </div>
        </section>

        <section className="py-8 px-6">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs text-muted-foreground text-center leading-relaxed">
              Individual results vary. Trading involves significant risk of loss. These testimonials reflect individual experiences and are not a guarantee of results. Past performance is not indicative of future results.
            </p>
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
