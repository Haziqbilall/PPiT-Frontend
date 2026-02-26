function Leadership() {
    const leaders = [
        { name: "Haziq Bilal", role: "CEO", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop" },
        { name: "Mamoon Chishti", role: "CTO", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop" },
        { name: "Sarem Waheed", role: "COO", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1000&auto=format&fit=crop" },
        { name: "Taha Ali", role: "CFO", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop" }
    ];

    return (
        <section id="leadership" className="section-padding bg-[var(--bg-card)]">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">Executive Leadership</h2>
                    <p className="text-slate-400 mt-4">The team driving the industrial revolution.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {leaders.map((leader, idx) => (
                        <div key={idx} className="group bg-[var(--bg-dark)] rounded-sm overflow-hidden border border-slate-800 hover:border-[var(--primary)] transition-all duration-300">
                            <div className="aspect-square overflow-hidden bg-slate-800 relative">
                                <img src={leader.image} alt={leader.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                                <div className="absolute inset-0 bg-[var(--primary)] mix-blend-overlay opacity-0 group-hover:opacity-40 transition-opacity"></div>
                            </div>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-bold text-white">{leader.name}</h3>
                                <div className="text-[var(--accent)] text-sm font-medium mt-1">{leader.role}</div>
                                <div className="flex justify-center space-x-3 mt-4">
                                    <a href="#" className="text-slate-500 hover:text-white"><div className="icon-linkedin text-lg"></div></a>
                                    <a href="#" className="text-slate-500 hover:text-white"><div className="icon-twitter text-lg"></div></a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}