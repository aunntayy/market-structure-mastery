import { Link } from "wouter";
import { CheckCircle, BarChart2, ArrowRight } from "lucide-react";

export default function CheckoutSuccess() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="sticky top-0 z-50 bg-[hsl(222,47%,9%)] border-b border-[hsl(217,32%,17%)]">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <Link href="/" className="flex items-center gap-2 w-fit">
            <div className="w-7 h-7 rounded bg-primary flex items-center justify-center">
              <BarChart2 className="w-3.5 h-3.5 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <span className="font-display font-bold text-sm text-foreground">
              Institutional<span className="text-primary">Edge</span> Trading
            </span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 rounded-full bg-[hsl(142,76%,36%,0.15)] border border-[hsl(142,76%,36%,0.4)] flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-10 h-10 text-[hsl(142,76%,50%)]" strokeWidth={1.5} />
          </div>

          <h1 className="font-display font-bold text-4xl text-foreground mb-4">
            Welcome to the Community
          </h1>
          <p className="text-muted-foreground text-lg mb-2 leading-relaxed">
            Your membership is now active. Check your email for your receipt and next steps.
          </p>
          <p className="text-muted-foreground text-sm mb-10">
            You'll receive an invite to the Discord community shortly.
          </p>

          <div className="bg-[hsl(217,32%,13%)] border border-[hsl(217,32%,22%)] rounded-xl p-6 mb-8 text-left">
            <h3 className="font-display font-semibold text-foreground mb-4">What happens next?</h3>
            <div className="space-y-3">
              {[
                "Check your email for your membership receipt",
                "Look for your Discord invite link in your inbox",
                "Introduce yourself in the community channel",
                "Start with the beginner foundations material",
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary text-xs font-bold">{i + 1}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{step}</span>
                </div>
              ))}
            </div>
          </div>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm px-8 py-3.5 rounded transition-colors"
            data-testid="go-to-dashboard"
          >
            Go to Your Dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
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
