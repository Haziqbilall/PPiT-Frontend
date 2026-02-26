function Leadership() {
  const leaders = [
    {
      name: "Haziq Bilal",
      role: "CEO",
      icon: "icon-user",
      description:
        "As the CEO of IndusIoT, I drive the overarching vision and strategic direction of the company. My goal is to revolutionize the industrial IoT landscape by building a platform rooted in trust, efficiency, and uncompromising quality. I focus on leading our exceptional team, forging key partnerships, and ensuring that every product and business decision we make aligns with our core mission of bringing reliable, seamless services to Industry 4.0.",
    },
    {
      name: "Mamoon Chishti",
      role: "CTO",
      icon: "icon-code",
      description:
        "As the CTO and Technical Lead, I architect IndusIoT's platform infrastructure from the ground up. My focus is on building a robust, secure, and highly scalable technology stack that ensures a seamless, frictionless experience for our users. By prioritizing platform performance and reliability, I design efficient, maintainable technical solutions that directly power our core mission of connecting industries with dependable IoT services.",
    },
    {
      name: "Sarem Waheed",
      role: "COO",
      icon: "icon-clipboard-check",
      description:
        "As the COO, I am the bridge between IndusIoT's strategic goals and our day-to-day execution. I oversee daily operations, optimize service workflows, and ensure that our processes are structured for maximum efficiency. By relying on data-driven decision-making and rigorous operational standards, I make sure our execution is flawless and that our service delivery remains consistently high for every client.",
    },
    {
      name: "Taha Ali",
      role: "CFO",
      icon: "icon-trending-up",
      description:
        "I serve as the CFO, bridging the gap between financial strategy and dynamic business growth. I oversee our budgeting and cash flow while ensuring our payment systems remain completely transparent and secure—a critical factor in building client trust. By leading data-backed financial initiatives, I drive sustainable revenue streams, aligning our financial health with scalable business expansion.",
    },
  ];

  return (
    <section id="leadership" className="section-padding bg-[var(--bg-card)]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Executive Leadership
          </h2>
          <p className="text-slate-400 mt-4">
            The team driving the industrial revolution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {leaders.map((leader, idx) => (
            <div key={idx} className="card">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-slate-700 rounded-lg flex items-center justify-center">
                    <div
                      className={`${leader.icon} text-[var(--accent)] text-2xl`}
                    ></div>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white">
                    {leader.name}
                  </h3>
                  <div className="text-[var(--accent)] text-sm font-medium mt-1 mb-3">
                    {leader.role}
                  </div>
                  <p className="text-[var(--text-muted)] text-sm leading-relaxed">
                    {leader.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
