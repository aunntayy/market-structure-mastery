export default function Disclaimer() {
  return (
    <div className="min-h-screen bg-background text-foreground py-20 px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-4xl font-display font-bold text-primary">Disclaimer</h1>
        <div className="space-y-6 text-muted-foreground">
          <p>
            <strong>Educational Purposes Only. Not Financial Advice. Trading Involves Significant Risk.</strong>
          </p>
          <p>
            The content provided by Institutional Edge Trading is for educational and informational purposes only. We do not provide financial, investment, or trading advice. All examples, trade setups, and strategies discussed are hypothetical and used solely to illustrate market concepts.
          </p>
          <p>
            Trading financial markets, including but not limited to forex, equities, futures, and cryptocurrencies, carries a high level of risk and may not be suitable for all investors. You could lose some or all of your initial investment. Therefore, you should not invest money that you cannot afford to lose.
          </p>
          <p>
            Institutional Edge Trading, its founders, and its instructors are not registered financial advisors. Any reliance you place on the information found on this platform is strictly at your own risk. Always consult with a qualified financial professional before making any investment decisions.
          </p>
        </div>
      </div>
    </div>
  );
}
