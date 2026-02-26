class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  componentDidCatch(error, errorInfo) { console.error(error, errorInfo); }
  render() { if (this.state.hasError) return <div>Error loading pricing.</div>; return this.props.children; }
}

function PricingPage() {
    const plans = [
        {
            name: "Developer Tier",
            price: "Free",
            desc: "For prototyping and hobbyists",
            features: ["10,000 messages/month", "Standard API Access", "Community Support", "1 Project", "Shared MQTT Cluster"],
            cta: "Start Free",
            highlight: false
        },
        {
            name: "Production Tier",
            price: "Rs. 500",
            period: "/ 1M messages",
            desc: "Pay-as-you-go for scaling deployments",
            features: ["Unlimited messages", "Usage-based billing", "Scalable infrastructure", "Priority Email Support", "99.5% SLA", "Data Retention 30 days"],
            cta: "Get Started",
            highlight: false
        },
        {
            name: "Enterprise Tier",
            price: "Custom",
            desc: "Dedicated infrastructure for mission-critical loads",
            features: ["Dedicated Cloud Environment", "99.9% Uptime SLA", "24/7 Phone Support", "Custom Contracts", "Unlimited Data Retention", "On-premise Options"],
            cta: "Contact Sales",
            highlight: true
        }
    ];

    return (
        <Layout activePage="pricing">
            <div className="bg-[var(--bg-dark)] py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Transparent Industrial Pricing</h1>
                        <p className="text-slate-400 max-w-2xl mx-auto text-lg">Predictable costs for unpredictable environments. Scale from one sensor to a million without breaking the bank.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {plans.map((plan, idx) => (
                            <div key={idx} className={`relative rounded-sm p-8 border ${plan.highlight ? 'bg-[var(--bg-card)] border-[var(--accent)] ring-1 ring-[var(--accent)] shadow-[0_0_30px_rgba(0,230,118,0.1)]' : 'bg-[var(--bg-card)] border-slate-700'}`}>
                                {plan.highlight && (
                                    <div className="absolute top-0 right-0 -mt-3 -mr-3 bg-[var(--accent)] text-[var(--bg-dark)] text-xs font-bold px-3 py-1 uppercase tracking-wide rounded-sm">
                                        Recommended
                                    </div>
                                )}
                                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                                <div className="mt-4 mb-2 flex items-baseline">
                                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                                    {plan.period && <span className="text-slate-400 ml-2">{plan.period}</span>}
                                </div>
                                <p className="text-slate-400 text-sm mb-6">{plan.desc}</p>
                                
                                <ul className="space-y-4 mb-8">
                                    {plan.features.map((feat, i) => (
                                        <li key={i} className="flex items-start">
                                            <div className="flex-shrink-0">
                                                <div className={`icon-check w-5 h-5 ${plan.highlight ? 'text-[var(--accent)]' : 'text-slate-500'}`}></div>
                                            </div>
                                            <span className="ml-3 text-sm text-slate-300">{feat}</span>
                                        </li>
                                    ))}
                                </ul>
                                
                                <a href="contact.html" className={`w-full block text-center py-3 rounded-sm font-medium transition-all ${plan.highlight ? 'btn-accent' : 'btn-outline border-slate-600 hover:bg-slate-700 text-white'}`}>
                                    {plan.cta}
                                </a>
                            </div>
                        ))}
                    </div>
                    
                    <div className="mt-20 border-t border-slate-800 pt-10 text-center">
                        <h4 className="text-white font-bold mb-4">Need a custom on-premise deployment?</h4>
                        <a href="contact.html" className="text-[var(--accent)] hover:underline">Talk to our solutions architect <span className="icon-arrow-right inline-block align-middle"></span></a>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><PricingPage /></ErrorBoundary>);