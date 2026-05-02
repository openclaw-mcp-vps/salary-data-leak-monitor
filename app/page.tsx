export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Privacy Protection
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Is Your Salary Being{" "}
          <span className="text-[#58a6ff]">Sold on the Dark Web?</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Salary Data Leak Monitor scans dark web marketplaces and public breach databases 24/7. Get instant alerts the moment your compensation data is found exposed or for sale.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Monitoring — $12/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. Instant setup. No credit card stored.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🔍</div>
            <h3 className="font-semibold text-white mb-1">Dark Web Scanning</h3>
            <p className="text-sm text-[#8b949e]">Continuous monitoring of underground forums and breach marketplaces for your email and company data.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">⚡</div>
            <h3 className="font-semibold text-white mb-1">Instant Alerts</h3>
            <p className="text-sm text-[#8b949e]">Email notifications the moment salary data tied to your identity is detected in a new breach or listing.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🏢</div>
            <h3 className="font-semibold text-white mb-1">HR & Executive Ready</h3>
            <p className="text-sm text-[#8b949e]">Monitor entire teams or individual profiles. Ideal for HR departments protecting employee compensation data.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-8">Simple, Transparent Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Professional</p>
          <div className="text-5xl font-bold text-white mb-1">$12</div>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Monitor up to 5 email addresses",
              "Dark web & breach database scanning",
              "Instant email alerts",
              "Monthly exposure reports",
              "Company domain monitoring",
              "Priority support"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors text-center"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does salary data end up on the dark web?</h3>
            <p className="text-sm text-[#8b949e]">HR system breaches, payroll provider hacks, and insider leaks are the most common sources. Attackers sell compensation data to competitors, recruiters, or use it for targeted phishing attacks against high earners.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What data do you monitor for?</h3>
            <p className="text-sm text-[#8b949e]">We scan for your email address, company domain, and name combinations appearing alongside salary figures, compensation packages, or payroll records in breach databases and dark web listings.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What happens when a leak is detected?</h3>
            <p className="text-sm text-[#8b949e]">You receive an immediate email alert with details about the breach source, what data was exposed, and recommended steps to protect yourself. We also provide a full incident report for HR or legal teams.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-sm text-[#6e7681]">
        <p>© {new Date().getFullYear()} Salary Data Leak Monitor. All rights reserved.</p>
      </footer>
    </main>
  );
}
