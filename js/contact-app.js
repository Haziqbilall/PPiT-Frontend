class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.error(error, errorInfo);
  }
  render() {
    if (this.state.hasError) return <div>Error loading contact page.</div>;
    return this.props.children;
  }
}

function ContactPage() {
  const [formStatus, setFormStatus] = React.useState("idle"); // idle, submitting, success, error

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("submitting");

    // Simulate API call
    setTimeout(() => {
      setFormStatus("success");
      // Reset form logic would go here
    }, 1500);
  };

  return (
    <Layout activePage="contact">
      <div className="min-h-screen bg-[var(--bg-dark)] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h1 className="text-4xl font-bold text-white mb-6">
                Get in touch with our solutions team
              </h1>
              <p className="text-slate-400 text-lg mb-10">
                Whether you need a custom enterprise deployment or have
                technical questions about our API, our engineers are ready to
                help.
              </p>

              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-sm bg-[var(--bg-card)] border border-slate-700 flex items-center justify-center">
                      <div className="icon-map-pin text-[var(--accent)] text-xl"></div>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-white font-medium text-lg">
                      Headquarters
                    </h3>
                    <p className="text-slate-400 mt-1">
                      102 Industrial Estate, Tech Park
                      <br />
                      Lahore, Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-sm bg-[var(--bg-card)] border border-slate-700 flex items-center justify-center">
                      <div className="icon-mail text-[var(--accent)] text-xl"></div>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-white font-medium text-lg">Email Us</h3>
                    <p className="text-slate-400 mt-1">
                      sales@indusiot.com
                      <br />
                      support@indusiot.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-sm bg-[var(--bg-card)] border border-slate-700 flex items-center justify-center">
                      <div className="icon-phone text-[var(--accent)] text-xl"></div>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-white font-medium text-lg">Call Us</h3>
                    <p className="text-slate-400 mt-1">
                      +92 (300) 123-4567
                      <br />
                      Mon-Fri, 9am - 6pm PKT
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[var(--bg-card)] p-8 rounded-sm border border-slate-700 shadow-xl">
              {formStatus === "success" ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                    <div className="icon-check text-green-500 text-4xl"></div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-slate-400">
                    Thank you for contacting us. Our team will get back to you
                    within 24 hours.
                  </p>
                  <button
                    onClick={() => setFormStatus("idle")}
                    className="mt-8 text-[var(--accent)] hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Get in Touch
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-slate-400 mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        className="w-full bg-[var(--bg-dark)] border border-slate-600 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-[var(--accent)] transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-sm font-medium text-slate-400 mb-2"
                      >
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        required
                        className="w-full bg-[var(--bg-dark)] border border-slate-600 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-[var(--accent)] transition-colors"
                        placeholder="Acme Industries"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="industry"
                        className="block text-sm font-medium text-slate-400 mb-2"
                      >
                        Industry
                      </label>
                      <select
                        id="industry"
                        className="w-full bg-[var(--bg-dark)] border border-slate-600 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-[var(--accent)] transition-colors"
                      >
                        <option>Manufacturing</option>
                        <option>Agriculture</option>
                        <option>Logistics</option>
                        <option>Energy</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="volume"
                        className="block text-sm font-medium text-slate-400 mb-2"
                      >
                        Expected Monthly Data
                      </label>
                      <select
                        id="volume"
                        className="w-full bg-[var(--bg-dark)] border border-slate-600 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-[var(--accent)] transition-colors"
                      >
                        <option>&lt; 1 Million Messages</option>
                        <option>1M - 10M Messages</option>
                        <option>10M - 100M Messages</option>
                        <option>100M+ Messages</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-slate-400 mb-2"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      rows="4"
                      className="w-full bg-[var(--bg-dark)] border border-slate-600 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-[var(--accent)] transition-colors"
                      placeholder="Tell us about your use case..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === "submitting"}
                    className={`w-full btn btn-primary py-4 font-bold text-lg ${formStatus === "submitting" ? "opacity-70 cursor-not-allowed" : ""}`}
                  >
                    {formStatus === "submitting" ? (
                      <span className="flex items-center">
                        <div className="icon-loader animate-spin mr-2"></div>{" "}
                        Sending...
                      </span>
                    ) : (
                      "Submit Request"
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <ErrorBoundary>
    <ContactPage />
  </ErrorBoundary>,
);
