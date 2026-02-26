class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  componentDidCatch(error, errorInfo) { console.error(error, errorInfo); }
  render() { if (this.state.hasError) return <div>Error loading privacy policy.</div>; return this.props.children; }
}

function PrivacyPage() {
    return (
        <Layout>
            <div className="bg-[var(--bg-dark)] py-20 min-h-screen">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-12 border-l-4 border-[var(--accent)] pl-6">
                        <h1 className="text-4xl font-bold text-white mb-2">Privacy Policy</h1>
                        <p className="text-slate-400">Last Updated: February 26, 2026</p>
                    </div>

                    <div className="bg-[var(--bg-card)] p-8 md:p-12 rounded-sm border border-slate-700 prose-custom">
                        <p>
                            IndusIoT ("we," "our," or "us") is committed to protecting the privacy and security of your data. 
                            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our 
                            Industrial IoT Platform-as-a-Service, including IndusStream, IndusStore, and IndusConnect.
                        </p>

                        <h2>1. Information We Collect</h2>
                        <h3>1.1 Account Information</h3>
                        <p>
                            We collect personal information when you register for an account, including your name, email address, company name, 
                            and billing information.
                        </p>

                        <h3>1.2 Industrial Telemetry Data</h3>
                        <p>
                            Our primary service involves processing industrial machine data (telemetry). We treat this data as your proprietary 
                            Intellectual Property. We do not inspect, sell, or share your raw telemetry data with third parties unless 
                            explicitly required by law or for necessary service maintenance.
                        </p>

                        <h3>1.3 Usage Logs</h3>
                        <p>
                            We collect system logs including IP addresses, browser types, API access times, and error reports to maintain 
                            platform security and reliability.
                        </p>

                        <h2>2. How We Use Your Information</h2>
                        <ul>
                            <li>To provide, operate, and maintain our PaaS infrastructure.</li>
                            <li>To process billing and payments.</li>
                            <li>To send administrative information, such as system updates and SLA alerts.</li>
                            <li>To detect and prevent fraudulent use or security breaches.</li>
                        </ul>

                        <h2>3. Data Sovereignty & Security</h2>
                        <p>
                            We implement industry-standard security measures, including AES-256 encryption for data at rest and TLS 1.3 
                            for data in transit. 
                        </p>
                        <p>
                            You retain full ownership of all sensor data ingested into IndusIoT. Upon account termination, we provide 
                            tools to export your data before it is permanently deleted from our servers after a 30-day grace period.
                        </p>

                        <h2>4. Third-Party Service Providers</h2>
                        <p>
                            We may share data with trusted third-party vendors who assist us in operating our platform (e.g., cloud hosting 
                            providers like AWS/Azure, payment processors). These partners are contractually obligated to keep your information confidential.
                        </p>

                        <h2>5. Contact Us</h2>
                        <p>
                            If you have questions about this Privacy Policy, please contact our Data Protection Officer at:
                            <br/>
                            <a href="mailto:privacy@indusiot.com" className="text-[var(--accent)] hover:underline">privacy@indusiot.com</a>
                        </p>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><PrivacyPage /></ErrorBoundary>);