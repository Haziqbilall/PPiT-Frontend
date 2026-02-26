function Markets() {
  const markets = [
    {
      title: "Textile Manufacturing",
      desc: "Transform your textile operations with real-time monitoring capabilities that track loom efficiency, thread breakage patterns, and power consumption metrics. Our platform enables predictive maintenance by analyzing machine data to reduce downtime, optimize production schedules, and minimize energy costs. Connect hundreds of looms and monitoring devices simultaneously while maintaining sub-second latency for critical alerts.",
      icon: "icon-shirt",
    },
    {
      title: "Large-Scale Agriculture",
      desc: "Revolutionize precision farming with IoT sensors deployed across vast agricultural landscapes. Monitor soil moisture levels, nutrient content, and weather conditions across thousands of acres to make data-driven irrigation decisions. Our system integrates with existing farm equipment and provides actionable insights that reduce water waste by up to 40%, optimize fertilizer application, and improve crop yields through intelligent automation.",
      icon: "icon-sprout",
    },
    {
      title: "Industrial System Integrators",
      desc: "Empower your integration projects with a robust, white-label IoT platform designed for customization. Build sophisticated client dashboards using our comprehensive REST APIs and real-time data streams. Our flexible architecture supports multi-tenant deployments, custom branding, and seamless integration with existing industrial control systems, PLCs, and SCADA infrastructure. Deploy solutions faster with pre-built components and extensive documentation.",
      icon: "icon-cpu",
    },
  ];

  return (
    <section className="section-padding bg-[var(--bg-dark)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-[var(--accent)] font-bold uppercase tracking-widest text-sm mb-2">
              Industries
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white">
              Target Markets
            </h3>
          </div>
          <a
            href="contact.html"
            className="hidden md:inline-flex items-center text-[var(--primary)] hover:text-[var(--accent)] font-medium transition-colors duration-300"
          >
            Discuss your industry needs{" "}
            <span className="icon-arrow-right ml-2"></span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {markets.map((market, idx) => (
            <div
              key={idx}
              className="group bg-slate-800/40 border border-slate-700/50 rounded-sm p-8 hover:border-[var(--accent)]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[var(--accent)]/10"
            >
              <div className="w-16 h-16 bg-[var(--accent)] text-[var(--bg-dark)] rounded-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className={`${market.icon} text-3xl`}></div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                {market.title}
              </h3>
              <p className="text-slate-300 text-base leading-relaxed mb-6">
                {market.desc}
              </p>
              <a
                href="contact.html"
                className="inline-flex items-center text-[var(--accent)] text-sm font-bold uppercase tracking-wider hover:underline transition-colors duration-300"
              >
                Learn more <span className="icon-arrow-right ml-2"></span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
