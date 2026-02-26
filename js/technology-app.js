class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  componentDidCatch(error, errorInfo) { console.error(error, errorInfo); }
  render() { if (this.state.hasError) return <div>Error loading technology.</div>; return this.props.children; }
}

function TechHero() {
    return (
        <section className="bg-[var(--bg-dark)] pt-20 pb-16 text-center">
            <div className="max-w-5xl mx-auto px-4">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Built on Open Standards</h1>
                <p className="text-slate-400 text-xl max-w-3xl mx-auto">
                    We leverage the best open-source technologies, hardened for enterprise security and scale. No proprietary lock-in.
                </p>
            </div>
        </section>
    );
}

function TechStackGrid() {
    const stack = [
        { category: "Frontend", items: ["Next.js", "React", "Tailwind CSS"], icon: "icon-layout" },
        { category: "Backend", items: ["NestJS (Node.js)", "Golang", "gRPC"], icon: "icon-server" },
        { category: "Database", items: ["PostgreSQL", "TimescaleDB", "Redis"], icon: "icon-database" },
        { category: "Infrastructure", items: ["Docker", "Kubernetes", "AWS / Azure"], icon: "icon-container" },
        { category: "Messaging", items: ["HiveMQ", "Mosquitto", "Kafka"], icon: "icon-message-square" },
        { category: "Monitoring", items: ["Prometheus", "Grafana", "ELK Stack"], icon: "icon-activity" }
    ];

    return (
        <section className="py-16 bg-[var(--bg-card)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {stack.map((group, idx) => (
                        <div key={idx} className="bg-[var(--bg-dark)] p-6 rounded-sm border border-slate-800 hover:border-[var(--primary)] transition-all duration-300">
                            <div className="flex items-center mb-4">
                                <div className={`${group.icon} text-[var(--accent)] text-xl mr-3`}></div>
                                <h3 className="text-lg font-bold text-white">{group.category}</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {group.items.map((item, i) => (
                                    <span key={i} className="px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-full border border-slate-700">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function ArchitectureDiagram() {
    return (
        <section className="py-24 bg-[var(--bg-dark)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white mb-4">System Architecture</h2>
                    <p className="text-slate-400">A high-level view of our decoupled microservices architecture.</p>
                </div>

                <div className="relative border border-slate-700 bg-[var(--bg-card)]/50 rounded-lg p-8 md:p-12 overflow-hidden">
                    {/* Background Grid */}
                    <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#4682B4 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>

                    <div className="relative z-10 flex flex-col gap-12">
                        {/* Layer 1: Edge */}
                        <div className="flex justify-center">
                            <div className="border border-dashed border-slate-600 p-4 rounded-lg bg-[var(--bg-dark)]/80 relative">
                                <span className="absolute -top-3 left-4 bg-[var(--bg-dark)] px-2 text-xs text-slate-500 uppercase">Edge Layer</span>
                                <div className="flex gap-4">
                                    <div className="bg-slate-800 p-3 rounded text-center min-w-[100px]">
                                        <div className="icon-cpu text-slate-400 mb-1 mx-auto"></div>
                                        <div className="text-xs text-white">PLC / SCADA</div>
                                    </div>
                                    <div className="bg-slate-800 p-3 rounded text-center min-w-[100px]">
                                        <div className="icon-wifi text-slate-400 mb-1 mx-auto"></div>
                                        <div className="text-xs text-white">IoT Gateway</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Arrow Down */}
                        <div className="flex justify-center -my-6">
                            <div className="icon-arrow-down text-slate-600 text-2xl"></div>
                        </div>

                        {/* Layer 2: Cloud Ingestion */}
                        <div className="flex justify-center">
                            <div className="border border-[var(--accent)] p-6 rounded-lg bg-[var(--bg-dark)]/90 shadow-[0_0_30px_rgba(0,230,118,0.05)] relative w-full max-w-3xl">
                                <span className="absolute -top-3 left-4 bg-[var(--bg-dark)] px-2 text-xs text-[var(--accent)] uppercase font-bold">IndusIoT Core Platform</span>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="bg-slate-800/50 p-4 rounded border border-slate-700 text-center">
                                        <div className="text-[var(--accent)] font-bold mb-2">MQTT Broker</div>
                                        <div className="text-xs text-slate-400">Load Balancing & Auth</div>
                                    </div>
                                    <div className="bg-slate-800/50 p-4 rounded border border-slate-700 text-center">
                                        <div className="text-[var(--primary)] font-bold mb-2">Stream Processor</div>
                                        <div className="text-xs text-slate-400">Rules Engine & Alerts</div>
                                    </div>
                                    <div className="bg-slate-800/50 p-4 rounded border border-slate-700 text-center">
                                        <div className="text-white font-bold mb-2">Time-Series DB</div>
                                        <div className="text-xs text-slate-400">Hot/Cold Storage</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Arrow Down */}
                        <div className="flex justify-center -my-6">
                            <div className="icon-arrow-down text-slate-600 text-2xl"></div>
                        </div>

                        {/* Layer 3: App */}
                        <div className="flex justify-center">
                            <div className="border border-slate-600 p-4 rounded-lg bg-[var(--bg-dark)]/80 relative">
                                <span className="absolute -top-3 left-4 bg-[var(--bg-dark)] px-2 text-xs text-slate-500 uppercase">Application Layer</span>
                                <div className="flex gap-4">
                                    <div className="bg-slate-800 p-3 rounded text-center min-w-[120px]">
                                        <div className="icon-layout text-white mb-1 mx-auto"></div>
                                        <div className="text-xs text-white">Web Dashboard</div>
                                    </div>
                                    <div className="bg-slate-800 p-3 rounded text-center min-w-[120px]">
                                        <div className="icon-smartphone text-white mb-1 mx-auto"></div>
                                        <div className="text-xs text-white">Mobile App</div>
                                    </div>
                                    <div className="bg-slate-800 p-3 rounded text-center min-w-[120px]">
                                        <div className="icon-code text-white mb-1 mx-auto"></div>
                                        <div className="text-xs text-white">REST API</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function TechnologyPage() {
    return (
        <Layout activePage="technology">
            <TechHero />
            <TechStackGrid />
            <ArchitectureDiagram />
        </Layout>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><TechnologyPage /></ErrorBoundary>);