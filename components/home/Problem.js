function Problem() {
    return (
        <section id="problem" className="section-padding bg-[var(--bg-card)]">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Traditional Solutions Fail</h2>
                    <p className="text-slate-400">Industrial IoT requires more than just standard web servers. We solve the three biggest bottlenecks in Industry 4.0 adoption.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-[var(--bg-dark)] p-8 rounded-sm border border-slate-800 hover:border-[var(--accent)] transition-all duration-300 group">
                        <div className="w-14 h-14 bg-red-900/20 rounded-md flex items-center justify-center mb-6 group-hover:bg-[var(--accent)]/10">
                            <div className="icon-database-zap text-red-500 text-3xl group-hover:text-[var(--accent)]"></div>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Data Overload</h3>
                        <p className="text-slate-400 leading-relaxed">
                            Legacy servers crash under millions of real-time sensor messages. Standard SQL databases cannot ingest high-frequency telemetry at scale.
                        </p>
                    </div>

                    <div className="bg-[var(--bg-dark)] p-8 rounded-sm border border-slate-800 hover:border-[var(--accent)] transition-all duration-300 group">
                        <div className="w-14 h-14 bg-yellow-900/20 rounded-md flex items-center justify-center mb-6 group-hover:bg-[var(--accent)]/10">
                            <div className="icon-circle-dollar-sign text-yellow-500 text-3xl group-hover:text-[var(--accent)]"></div>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Currency & Cost Barriers</h3>
                        <p className="text-slate-400 leading-relaxed">
                            Foreign IoT platforms charge in USD, creating unpredictable costs due to exchange rate fluctuations. IndusIoT offers stable local pricing.
                        </p>
                    </div>

                    <div className="bg-[var(--bg-dark)] p-8 rounded-sm border border-slate-800 hover:border-[var(--accent)] transition-all duration-300 group">
                        <div className="w-14 h-14 bg-blue-900/20 rounded-md flex items-center justify-center mb-6 group-hover:bg-[var(--accent)]/10">
                            <div className="icon-network text-blue-500 text-3xl group-hover:text-[var(--accent)]"></div>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">IT vs OT Gap</h3>
                        <p className="text-slate-400 leading-relaxed">
                            Factories lack localized middleware connecting legacy machines (OT) to modern dashboards (IT). We provide the missing translation layer.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}