class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  componentDidCatch(error, errorInfo) { console.error(error, errorInfo); }
  render() { if (this.state.hasError) return <div>Error loading terms of service.</div>; return this.props.children; }
}

function TermsPage() {
    return (
        <Layout>
            <div className="bg-[var(--bg-dark)] py-20 min-h-screen">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-12 border-l-4 border-[var(--primary)] pl-6">
                        <h1 className="text-4xl font-bold text-white mb-2">Terms of Service</h1>
                        <p className="text-slate-400">Effective Date: February 26, 2026</p>
                    </div>

                    <div className="bg-[var(--bg-card)] p-8 md:p-12 rounded-sm border border-slate-700 prose-custom">
                        <p>
                            Please read these Terms of Service ("Terms") carefully before using the IndusIoT platform operated by IndusIoT Inc.
                            Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms.
                        </p>

                        <h2>1. Acceptable Use</h2>
                        <p>
                            You agree not to use the Service to:
                        </p>
                        <ul>
                            <li>Transmit any data that contains viruses, malware, or harmful code.</li>
                            <li>Attempt to gain unauthorized access to other tenants' data in our multi-tenant environment.</li>
                            <li>Exceed the API rate limits or message quotas associated with your subscription tier without prior authorization.</li>
                        </ul>

                        <h2>2. Service Level Agreement (SLA)</h2>
                        <h3>2.1 Uptime Guarantee</h3>
                        <p>
                            For Enterprise Tier customers, we guarantee 99.9% monthly uptime. If we fail to meet this guarantee, you may be eligible 
                            for service credits as defined in your specific Service Agreement.
                        </p>
                        <h3>2.2 Scheduled Maintenance</h3>
                        <p>
                            We reserve the right to perform scheduled maintenance windows, during which the Service may be unavailable. We will provide 
                            at least 48 hours notice for routine maintenance.
                        </p>

                        <h2>3. Intellectual Property</h2>
                        <p>
                            The Service and its original content (excluding Content provided by users), features, and functionality are and will 
                            remain the exclusive property of IndusIoT and its licensors.
                        </p>
                        <p>
                            You retain all rights to any data, information, or material ("Customer Data") that you submit to the Service in the 
                            course of using the Service.
                        </p>

                        <h2>4. Limitation of Liability</h2>
                        <p>
                            In no event shall IndusIoT, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for 
                            any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, 
                            data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access 
                            or use the Service; (ii) any conduct or content of any third party on the Service.
                        </p>
                        <p className="font-bold text-white bg-red-900/20 p-4 border-l-2 border-red-500 rounded-sm">
                            Disclaimer: IndusIoT is not certified for use in life-critical systems or safety-critical control loops where failure 
                            could result in personal injury or death.
                        </p>

                        <h2>5. Termination</h2>
                        <p>
                            We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, 
                            including without limitation if you breach the Terms. Upon termination, your right to use the Service will immediately cease.
                        </p>

                        <h2>6. Governing Law</h2>
                        <p>
                            These Terms shall be governed and construed in accordance with the laws of Pakistan, without regard to its conflict of law provisions.
                        </p>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><TermsPage /></ErrorBoundary>);