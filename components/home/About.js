function About() {
    return (
        <section id="about" className="section-padding bg-[var(--bg-dark)] border-t border-slate-900">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-[var(--accent)] font-bold uppercase tracking-widest text-sm mb-2">Company Overview</h2>
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Built Specifically for Industrial Environments</h3>
                        <p className="text-slate-400 text-lg leading-relaxed mb-6">
                            IndusIoT is a Platform-as-a-Service (PaaS) designed to handle the rigorous demands of modern factories. We provide scalable backend infrastructure — message brokers, time-series databases, and secure APIs — to handle millions of real-time sensor messages without failure.
                        </p>
                        
                        <div className="space-y-6 mt-8">
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[var(--bg-card)] border border-[var(--primary)] text-[var(--primary)]">
                                        <div className="icon-eye text-2xl"></div>
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-medium text-white">Our Vision</h4>
                                    <p className="mt-1 text-slate-400">To become the digital backbone of the region’s industrial transformation.</p>
                                </div>
                            </div>
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[var(--bg-card)] border border-[var(--primary)] text-[var(--primary)]">
                                        <div className="icon-target text-2xl"></div>
                                    </div>
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-medium text-white">Our Mission</h4>
                                    <p className="mt-1 text-slate-400">To provide secure, scalable, low-latency data pipelines that empower factories to build real-time monitoring systems.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="relative">
                        <div className="absolute -inset-4 bg-[var(--primary)] opacity-20 blur-xl rounded-full"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" 
                            alt="Industrial Engineer with Tablet" 
                            className="relative rounded-sm border border-slate-700 shadow-2xl z-10 grayscale hover:grayscale-0 transition-all duration-500"
                        />
                        <div className="absolute -bottom-6 -right-6 bg-[var(--bg-card)] p-6 border border-slate-700 rounded-sm z-20 shadow-xl hidden md:block">
                            <div className="flex items-center gap-4">
                                <div className="icon-server text-[var(--accent)] text-3xl"></div>
                                <div>
                                    <div className="text-white font-bold">Server Load</div>
                                    <div className="text-slate-400 text-sm">Optimal • 24% Capacity</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}