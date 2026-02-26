function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[var(--bg-dark)]">
      {/* Background Animation/Image */}
      <div className="absolute inset-0 z-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
          alt="Industrial Data"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)] via-transparent to-[var(--bg-dark)]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-dark)] via-transparent to-[var(--bg-dark)]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full border border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)] text-sm font-medium mb-8">
          <span className="flex h-2 w-2 rounded-full bg-[var(--accent)] mr-2 animate-pulse"></span>
          Powering Industry 4.0
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-8 leading-tight">
          Bridging the Gap Between <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-300 to-slate-500">
            Legacy Machines
          </span>{" "}
          &<span className="text-[var(--accent)]"> Future Insights</span>
        </h1>

        <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-400 mb-10">
          Industrial-grade Platform-as-a-Service built to power Industry 4.0
          across manufacturing and agriculture.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="pricing.html" className="btn btn-accent text-lg">
            Start Developer Tier Free
            <span className="icon-arrow-right ml-2"></span>
          </a>
          <a
            href="contact.html"
            className="btn btn-outline border-slate-600 text-white hover:border-white text-lg"
          >
            Contact Sales
          </a>
        </div>

        {/* Grid Stats overlay */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-800 pt-8 text-slate-500">
          <div>
            <div className="text-3xl font-bold text-white mb-1">99.9%</div>
            <div className="text-xs uppercase tracking-wider">Uptime SLA</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">&lt;10ms</div>
            <div className="text-xs uppercase tracking-wider">Latency</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">10M+</div>
            <div className="text-xs uppercase tracking-wider">Messages/Sec</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">AES-256</div>
            <div className="text-xs uppercase tracking-wider">Encryption</div>
          </div>
        </div>
      </div>
    </section>
  );
}
