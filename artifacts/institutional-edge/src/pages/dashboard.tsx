import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Sparkles, TrendingUp } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground">
              <TrendingUp className="h-4 w-4" />
            </div>
            <span className="font-display text-sm font-semibold">
              Institutional<span className="text-primary">Edge</span>
            </span>
          </Link>
          <Link href="/plans" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            View the program
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16">
        <div className="rounded-2xl border border-border/70 bg-[hsl(217,32%,13%)] p-8 shadow-sm">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm text-primary">
            <Sparkles className="h-4 w-4" />
            Waitlist access is open
          </div>
          <h1 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
            The next cohort is being curated now.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Join the waitlist to get early access, priority onboarding, and the first updates for the next round of live mentorship.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#waitlist"
              className="inline-flex items-center gap-2 rounded bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Join the waitlist
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/plans"
              className="rounded border border-border/70 px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              See the curriculum
            </Link>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            "Early access to the next cohort",
            "Priority placement for mentorship",
            "Direct updates on curriculum and events",
          ].map((item) => (
            <div key={item} className="rounded-xl border border-border/70 bg-card/60 p-5">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <p className="text-sm text-muted-foreground">{item}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
