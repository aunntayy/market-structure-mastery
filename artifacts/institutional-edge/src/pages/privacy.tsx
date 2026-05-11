export default function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground py-20 px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-4xl font-display font-bold text-primary">Privacy Policy</h1>
        <div className="space-y-6 text-muted-foreground">
          <p>
            At Institutional Edge Trading, we are committed to protecting your privacy and ensuring the security of your personal information.
          </p>
          <h2 className="text-2xl font-bold text-foreground">1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us when registering for an account, including your name, email address, and payment information. We also collect basic usage data to improve our educational platform.
          </p>
          <h2 className="text-2xl font-bold text-foreground">2. How We Use Your Information</h2>
          <p>
            Your information is used to provide access to our educational content, process payments, send important account updates, and deliver our weekly newsletters and market breakdowns.
          </p>
          <h2 className="text-2xl font-bold text-foreground">3. Data Protection</h2>
          <p>
            We implement standard security measures to protect your data. We do not sell or rent your personal information to third parties. Payment processing is handled securely by our third-party payment providers.
          </p>
        </div>
      </div>
    </div>
  );
}
