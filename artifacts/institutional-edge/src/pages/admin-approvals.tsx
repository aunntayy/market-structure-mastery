import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, CheckCircle, Loader2 } from "lucide-react";

interface WaitlistApplication {
  name: string;
  email: string;
  status: "pending" | "approved";
  tradingExperience?: string;
  goals?: string;
  challenges?: string;
  whyJoin?: string;
  submittedAt: string;
  approvedAt?: string;
  approvedBy?: string;
}

export default function AdminApprovals() {
  const [applications, setApplications] = useState<WaitlistApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyEmail, setBusyEmail] = useState<string | null>(null);

  const loadApplications = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/waitlist/admin/applications", {
        headers: { "x-admin-secret": "dev-admin-secret" },
      });
      if (!res.ok) throw new Error("Unable to load applications");
      const data = await res.json();
      setApplications(data.applications ?? []);
    } catch {
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  const approveApplication = async (email: string) => {
    setBusyEmail(email);
    try {
      const res = await fetch("/api/waitlist/admin/approve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": "dev-admin-secret",
        },
        body: JSON.stringify({ email, approvedBy: "admin" }),
      });
      if (!res.ok) throw new Error("Unable to approve application");
      await loadApplications();
    } catch {
      // Keep the UI responsive even if approval fails.
    } finally {
      setBusyEmail(null);
    }
  };

  useEffect(() => {
    void loadApplications();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-[hsl(217,32%,17%)] bg-[hsl(222,47%,9%)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded bg-primary">
              <CheckCircle className="h-3.5 w-3.5 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <span className="font-display text-sm font-bold text-foreground">
              Institutional<span className="text-primary">Edge</span> Admin
            </span>
          </Link>
          <Link href="/plans" className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to plans
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-8">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">Admin Panel</p>
          <h1 className="font-display text-4xl font-bold text-foreground">Waitlist approvals</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
            Review submitted applications and approve them to unlock the pricing page for the applicant.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading applications…
          </div>
        ) : applications.length === 0 ? (
          <div className="rounded-2xl border border-[hsl(217,32%,20%)] bg-[hsl(217,32%,13%)] p-6 text-sm text-muted-foreground">
            No applications have been submitted yet.
          </div>
        ) : (
          <div className="space-y-3">
            {applications.map((application) => (
              <div key={application.email} className="rounded-2xl border border-[hsl(217,32%,20%)] bg-[hsl(217,32%,13%)] p-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h2 className="font-display text-lg font-semibold text-foreground">{application.name}</h2>
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] ${application.status === "approved" ? "bg-[hsl(43,74%,66%,0.15)] text-primary" : "bg-[hsl(217,32%,24%)] text-muted-foreground"}`}>
                        {application.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{application.email}</p>
                    <div className="mt-4 grid gap-3 text-sm md:grid-cols-2">
                      <div className="rounded-xl border border-[hsl(217,32%,20%)] bg-[hsl(222,47%,9%)] p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">Trading experience</p>
                        <p className="mt-2 text-foreground">{application.tradingExperience || "Not provided"}</p>
                      </div>
                      <div className="rounded-xl border border-[hsl(217,32%,20%)] bg-[hsl(222,47%,9%)] p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">Goals</p>
                        <p className="mt-2 text-foreground">{application.goals || "Not provided"}</p>
                      </div>
                      <div className="rounded-xl border border-[hsl(217,32%,20%)] bg-[hsl(222,47%,9%)] p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">Challenges</p>
                        <p className="mt-2 text-foreground">{application.challenges || "Not provided"}</p>
                      </div>
                      <div className="rounded-xl border border-[hsl(217,32%,20%)] bg-[hsl(222,47%,9%)] p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">Why join</p>
                        <p className="mt-2 text-foreground">{application.whyJoin || "Not provided"}</p>
                      </div>
                    </div>
                    <p className="mt-4 text-xs text-muted-foreground">
                      Submitted {new Date(application.submittedAt).toLocaleString()}
                    </p>
                    {application.approvedAt && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        Approved {new Date(application.approvedAt).toLocaleString()} {application.approvedBy ? `by ${application.approvedBy}` : ""}
                      </p>
                    )}
                  </div>

                  {application.status !== "approved" ? (
                    <button
                      onClick={() => approveApplication(application.email)}
                      disabled={busyEmail === application.email}
                      className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
                    >
                      {busyEmail === application.email ? (
                        <span className="inline-flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Approving…</span>
                      ) : (
                        "Approve"
                      )}
                    </button>
                  ) : (
                    <span className="text-sm font-medium text-primary">Approved</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
