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
    if (this.state.hasError) return <div>Error loading products.</div>;
    return this.props.children;
  }
}

function ProductHero() {
  return (
    <section className="bg-[var(--bg-dark)] py-16 relative overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, #00E676 0px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #00E676 0px, transparent 1px, transparent 40px)",
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 via-transparent to-[var(--accent)]/10"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--primary)]/15 to-transparent"></div>
      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-[var(--accent)] rounded-full blur-3xl opacity-10 animate-pulse"></div>
      <div
        className="absolute bottom-10 right-20 w-40 h-40 bg-[var(--primary)] rounded-full blur-3xl opacity-10 animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="inline-flex items-center px-4 py-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/5 text-[var(--accent)] text-sm font-medium mb-6">
          <span className="flex h-2 w-2 rounded-full bg-[var(--accent)] mr-2 animate-pulse"></span>
          Enterprise-Grade Infrastructure
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
          The Complete <br />
          <span className="text-[var(--accent)]">Industrial IoT Stack</span>
        </h1>
        <p className="text-slate-400 text-xl max-w-3xl leading-relaxed mb-8">
          From the sensor edge to the cloud dashboard. A unified suite of tools
          engineered for high-frequency industrial telemetry, built to scale
          from prototype to production.
        </p>
        <div className="flex flex-wrap gap-6 text-sm">
          <div className="flex items-center">
            <div className="icon-shield text-[var(--accent)] text-xl mr-2"></div>
            <span className="text-slate-300">SOC 2 Compliant</span>
          </div>
          <div className="flex items-center">
            <div className="icon-zap text-[var(--accent)] text-xl mr-2"></div>
            <span className="text-slate-300">99.99% Uptime SLA</span>
          </div>
          <div className="flex items-center">
            <div className="icon-globe text-[var(--accent)] text-xl mr-2"></div>
            <span className="text-slate-300">Multi-Region Deployment</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductSection({
  id,
  title,
  subtitle,
  icon,
  features,
  image,
  align = "left",
  stats,
  useCases,
}) {
  return (
    <section
      id={id}
      className="py-16 bg-[var(--bg-card)] border-b border-slate-800 last:border-0 relative overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, #4682B4 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        ></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`flex flex-col lg:flex-row gap-12 items-center ${align === "right" ? "lg:flex-row-reverse" : ""}`}
        >
          <div className="flex-1">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-sm bg-gradient-to-br from-[var(--bg-dark)] to-slate-900 border-2 border-[var(--primary)] text-[var(--accent)] mb-5 shadow-[0_0_30px_rgba(0,230,118,0.15)] hover:shadow-[0_0_40px_rgba(0,230,118,0.25)] transition-all duration-300">
              <div className={`${icon} text-4xl`}></div>
            </div>
            <h2 className="text-4xl font-bold text-white mb-2">{title}</h2>
            <h3 className="text-[var(--primary)] font-semibold text-xl mb-6">
              {subtitle}
            </h3>

            {/* Stats Grid */}
            {stats && (
              <div className="grid grid-cols-3 gap-4 mb-6 p-5 bg-[var(--bg-dark)] border border-slate-700 rounded-sm">
                {stats.map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-2xl font-bold text-[var(--accent)] mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-slate-500 uppercase tracking-wide">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Built for mission-critical reliability. When milliseconds matter
              and downtime costs millions, our infrastructure ensures your data
              arrives intact, every time.
            </p>

            <div className="space-y-4 mb-6">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start group">
                  <div className="icon-check-circle text-[var(--accent)] mt-1 mr-4 text-xl group-hover:scale-110 transition-transform"></div>
                  <div className="flex-1">
                    <strong className="block text-white text-base mb-1 font-semibold">
                      {feature.title}
                    </strong>
                    <span className="text-slate-400 text-sm leading-relaxed">
                      {feature.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Use Cases */}
            {useCases && (
              <div className="mt-6 p-5 bg-gradient-to-br from-[var(--primary)]/5 to-transparent border-l-4 border-[var(--accent)] rounded-sm">
                <h4 className="text-white font-bold mb-3 text-sm uppercase tracking-wider">
                  Ideal For:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {useCases.map((useCase, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-[var(--bg-dark)] text-slate-300 text-sm rounded-full border border-slate-700"
                    >
                      {useCase}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex-1 w-full relative">
            {/* Background glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[var(--primary)]/5 to-[var(--accent)]/5 blur-2xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
            <div className="relative rounded-sm overflow-hidden border border-slate-700 shadow-2xl group bg-[var(--bg-dark)] hover:border-[var(--primary)]/50 transition-colors">
              <div className="absolute top-0 left-0 w-full h-8 bg-slate-800 flex items-center px-4 space-x-2 border-b border-slate-700">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-4 text-xs text-slate-600 font-mono">
                  IndusIoT Platform
                </span>
              </div>
              <div className="p-6 pt-10 min-h-[280px] flex items-center justify-center relative">
                {/* Subtle grid overlay */}
                <div
                  className="absolute inset-0 opacity-[0.02]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, #00E676 0px, transparent 1px, transparent 20px), repeating-linear-gradient(90deg, #00E676 0px, transparent 1px, transparent 20px)",
                    backgroundSize: "20px 20px",
                  }}
                ></div>
                {/* Abstract Visual Representation */}
                {id === "stream" && (
                  <div className="w-full space-y-6">
                    {/* Header with metrics */}
                    <div className="flex justify-between items-center text-xs text-slate-400 font-mono mb-4">
                      <div className="flex items-center">
                        <div className="w-2 h-2 rounded-full bg-[var(--accent)] mr-2 animate-pulse"></div>
                        <span className="text-[var(--accent)]">
                          BROKER ACTIVE
                        </span>
                      </div>
                      <span>Cluster: 3/3 Nodes</span>
                    </div>

                    {/* MQTT Topics */}
                    <div className="space-y-3">
                      <div className="bg-slate-800/50 p-3 rounded border-l-2 border-[var(--accent)]">
                        <div className="text-xs text-slate-500 mb-1">TOPIC</div>
                        <div className="text-sm text-white font-mono">
                          factory/line1/temperature
                        </div>
                        <div className="flex justify-between mt-2 text-xs">
                          <span className="text-slate-400">QoS: 2</span>
                          <span className="text-[var(--accent)]">
                            8,432 msg/s
                          </span>
                        </div>
                      </div>

                      <div className="bg-slate-800/50 p-3 rounded border-l-2 border-[var(--primary)]">
                        <div className="text-xs text-slate-500 mb-1">TOPIC</div>
                        <div className="text-sm text-white font-mono">
                          factory/line2/pressure
                        </div>
                        <div className="flex justify-between mt-2 text-xs">
                          <span className="text-slate-400">QoS: 1</span>
                          <span className="text-[var(--primary)]">
                            12,851 msg/s
                          </span>
                        </div>
                      </div>

                      <div className="bg-slate-800/50 p-3 rounded border-l-2 border-blue-500">
                        <div className="text-xs text-slate-500 mb-1">TOPIC</div>
                        <div className="text-sm text-white font-mono">
                          warehouse/sensors/motion
                        </div>
                        <div className="flex justify-between mt-2 text-xs">
                          <span className="text-slate-400">QoS: 0</span>
                          <span className="text-blue-400">3,245 msg/s</span>
                        </div>
                      </div>
                    </div>

                    {/* Status footer */}
                    <div className="pt-4 border-t border-slate-700 flex justify-between text-xs">
                      <span className="text-slate-500">Uptime: 99.98%</span>
                      <span className="text-[var(--accent)]">
                        Latency: 3.2ms
                      </span>
                    </div>
                  </div>
                )}
                {id === "store" && (
                  <div className="w-full h-full space-y-4">
                    {/* Chart Header */}
                    <div className="flex justify-between items-center text-xs text-slate-400 mb-4">
                      <div>
                        <div className="text-white font-semibold mb-1">
                          Temperature Trend
                        </div>
                        <div className="text-slate-500">
                          Last 24 Hours • Line 1 Sensor Array
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[var(--accent)] font-bold">
                          89.2°C
                        </div>
                        <div className="text-slate-500">Current</div>
                      </div>
                    </div>

                    {/* Time Series Chart */}
                    <div className="relative h-48 flex items-end justify-between gap-1 bg-slate-900/50 p-4 rounded border border-slate-700">
                      {[
                        { h: 40, temp: 75 },
                        { h: 65, temp: 82 },
                        { h: 45, temp: 78 },
                        { h: 70, temp: 85 },
                        { h: 85, temp: 89 },
                        { h: 60, temp: 81 },
                        { h: 75, temp: 86 },
                        { h: 55, temp: 80 },
                        { h: 80, temp: 87 },
                        { h: 95, temp: 91 },
                        { h: 70, temp: 85 },
                        { h: 60, temp: 81 },
                        { h: 85, temp: 89 },
                        { h: 90, temp: 90 },
                        { h: 100, temp: 92 },
                      ].map((data, i) => (
                        <div
                          key={i}
                          className="w-full relative group cursor-pointer"
                        >
                          <div
                            className="w-full bg-gradient-to-t from-[var(--primary)] to-[var(--accent)] opacity-80 hover:opacity-100 transition-all duration-300 rounded-t"
                            style={{ height: `${data.h}%` }}
                          ></div>
                          {/* Tooltip on hover */}
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 px-2 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {data.temp}°C
                          </div>
                        </div>
                      ))}

                      {/* Y-axis labels */}
                      <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-slate-500 -ml-8">
                        <span>95°</span>
                        <span>85°</span>
                        <span>75°</span>
                      </div>
                    </div>

                    {/* X-axis time labels */}
                    <div className="flex justify-between text-xs text-slate-500 px-4">
                      <span>00:00</span>
                      <span>06:00</span>
                      <span>12:00</span>
                      <span>18:00</span>
                      <span className="text-[var(--accent)]">Now</span>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 text-center text-xs pt-2 border-t border-slate-700">
                      <div>
                        <div className="text-slate-500">Min</div>
                        <div className="text-white font-semibold">75.2°C</div>
                      </div>
                      <div>
                        <div className="text-slate-500">Avg</div>
                        <div className="text-white font-semibold">84.7°C</div>
                      </div>
                      <div>
                        <div className="text-slate-500">Max</div>
                        <div className="text-[var(--accent)] font-semibold">
                          92.1°C
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {id === "connect" && (
                  <div className="w-full space-y-8">
                    {/* Connection Flow */}
                    <div className="flex items-center justify-between">
                      <div className="text-center">
                        <div className="w-16 h-16 rounded-full border-2 border-slate-600 bg-slate-800 flex items-center justify-center mb-2 hover:border-[var(--accent)] transition-colors">
                          <div className="icon-smartphone text-slate-300 text-2xl"></div>
                        </div>
                        <div className="text-xs text-slate-400 font-semibold">
                          Mobile App
                        </div>
                        <div className="text-xs text-slate-600">
                          iOS/Android
                        </div>
                      </div>

                      <div className="flex-1 mx-4 relative">
                        <div className="h-0.5 bg-slate-700 relative overflow-hidden">
                          <div className="absolute inset-0 bg-[var(--accent)] w-1/3 animate-[slideRight_1.5s_infinite]"></div>
                        </div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--bg-dark)] px-2 text-xs text-[var(--accent)] font-mono">
                          HTTPS
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="w-20 h-20 rounded-sm border-2 border-[var(--accent)] bg-[var(--accent)]/10 flex items-center justify-center mb-2 shadow-[0_0_20px_var(--accent-glow)] hover:shadow-[0_0_30px_var(--accent-glow)] transition-all">
                          <div className="icon-shield text-[var(--accent)] text-3xl"></div>
                        </div>
                        <div className="text-xs text-[var(--accent)] font-bold">
                          IndusConnect
                        </div>
                        <div className="text-xs text-slate-600">
                          API Gateway
                        </div>
                      </div>

                      <div className="flex-1 mx-4 relative">
                        <div className="h-0.5 bg-slate-700 relative overflow-hidden">
                          <div className="absolute inset-0 bg-[var(--accent)] w-1/3 animate-[slideRight_1.5s_infinite]"></div>
                        </div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--bg-dark)] px-2 text-xs text-[var(--accent)] font-mono">
                          TLS 1.3
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="w-16 h-16 rounded-full border-2 border-slate-600 bg-slate-800 flex items-center justify-center mb-2 hover:border-[var(--primary)] transition-colors">
                          <div className="icon-database text-slate-300 text-2xl"></div>
                        </div>
                        <div className="text-xs text-slate-400 font-semibold">
                          Backend
                        </div>
                        <div className="text-xs text-slate-600">Data Layer</div>
                      </div>
                    </div>

                    {/* API Request Example */}
                    <div className="bg-slate-900/50 p-4 rounded border border-slate-700 font-mono text-xs">
                      <div className="text-[var(--accent)] mb-2">
                        // API Request Example
                      </div>
                      <div className="text-slate-400">
                        <span className="text-blue-400">GET</span>{" "}
                        /api/v1/sensors/temperature
                      </div>
                      <div className="text-slate-600 ml-4 mt-1">
                        Authorization: Bearer{" "}
                        <span className="text-slate-500">jwt_token</span>
                      </div>
                      <div className="border-t border-slate-700 mt-3 pt-3 text-slate-500">
                        <span className="text-green-400">200 OK</span> •
                        Response time:{" "}
                        <span className="text-[var(--accent)]">24ms</span>
                      </div>
                    </div>

                    {/* Security Features */}
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="bg-slate-800/50 p-2 rounded">
                        <div className="icon-lock text-[var(--accent)] mb-1"></div>
                        <div className="text-xs text-slate-400">OAuth 2.0</div>
                      </div>
                      <div className="bg-slate-800/50 p-2 rounded">
                        <div className="icon-key text-[var(--accent)] mb-1"></div>
                        <div className="text-xs text-slate-400">API Keys</div>
                      </div>
                      <div className="bg-slate-800/50 p-2 rounded">
                        <div className="icon-shield-check text-[var(--accent)] mb-1"></div>
                        <div className="text-xs text-slate-400">RBAC</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DataFlowDiagram() {
  return (
    <section className="py-16 bg-[var(--bg-dark)] border-t border-slate-800 relative overflow-hidden">
      {/* Diagonal stripes background */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #00E676 0px, transparent 2px, transparent 40px)",
            backgroundSize: "60px 60px",
          }}
        ></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 relative z-10">
          <h2 className="text-4xl font-bold text-white mb-4">
            Seamless Data Pipeline
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Watch your data flow from edge devices to actionable insights in
            milliseconds. Every component engineered for industrial resilience.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line with animated dots */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-slate-800 via-[var(--accent)]/30 to-slate-800 -translate-y-1/2 z-0">
            <div className="absolute top-1/2 -translate-y-1/2 left-0 w-3 h-3 rounded-full bg-[var(--accent)] animate-pulse"></div>
            <div
              className="absolute top-1/2 -translate-y-1/2 left-1/3 w-3 h-3 rounded-full bg-[var(--accent)] animate-pulse"
              style={{ animationDelay: "0.3s" }}
            ></div>
            <div
              className="absolute top-1/2 -translate-y-1/2 left-2/3 w-3 h-3 rounded-full bg-[var(--accent)] animate-pulse"
              style={{ animationDelay: "0.6s" }}
            ></div>
            <div
              className="absolute top-1/2 -translate-y-1/2 right-0 w-3 h-3 rounded-full bg-[var(--accent)] animate-pulse"
              style={{ animationDelay: "0.9s" }}
            ></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
            <div className="bg-gradient-to-br from-[var(--bg-card)] to-slate-900 p-6 rounded-sm border border-slate-700 hover:border-slate-600 flex flex-col items-center text-center transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-20 h-20 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center mb-4 shadow-lg">
                <div className="icon-cpu text-slate-400 text-3xl"></div>
              </div>
              <h4 className="text-white font-bold text-lg mb-2">
                Edge Devices
              </h4>
              <p className="text-slate-400 text-sm mb-4">
                Sensors, PLCs & Controllers
              </p>
              <div className="text-xs text-slate-500 space-y-1">
                <div>Modbus RTU/TCP</div>
                <div>OPC-UA</div>
                <div>Ethernet/IP</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[var(--bg-card)] to-slate-900 p-6 rounded-sm border-2 border-[var(--accent)] shadow-[0_0_30px_rgba(0,230,118,0.2)] flex flex-col items-center text-center transform md:-translate-y-6 transition-all duration-300 hover:transform hover:md:-translate-y-8">
              <div className="w-20 h-20 rounded-full bg-[var(--accent)]/10 border-2 border-[var(--accent)] flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,230,118,0.3)]">
                <div className="icon-radio text-[var(--accent)] text-3xl"></div>
              </div>
              <h4 className="text-white font-bold text-lg mb-2">IndusStream</h4>
              <p className="text-[var(--accent)] text-sm font-semibold mb-4">
                MQTT Message Broker
              </p>
              <div className="text-xs text-slate-400 space-y-1">
                <div>10M+ msg/sec</div>
                <div>QoS 0,1,2</div>
                <div>HA Clustering</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[var(--bg-card)] to-slate-900 p-6 rounded-sm border-2 border-[var(--primary)] shadow-[0_0_20px_rgba(70,130,180,0.15)] flex flex-col items-center text-center transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-20 h-20 rounded-full bg-[var(--primary)]/10 border-2 border-[var(--primary)] flex items-center justify-center mb-4 shadow-lg">
                <div className="icon-database text-[var(--primary)] text-3xl"></div>
              </div>
              <h4 className="text-white font-bold text-lg mb-2">IndusStore</h4>
              <p className="text-[var(--primary)] text-sm font-semibold mb-4">
                Time-Series Database
              </p>
              <div className="text-xs text-slate-400 space-y-1">
                <div>1B+ points/day</div>
                <div>90% compression</div>
                <div>Sub-100ms queries</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[var(--bg-card)] to-slate-900 p-6 rounded-sm border border-slate-700 hover:border-slate-600 flex flex-col items-center text-center transition-all duration-300 hover:transform hover:scale-105">
              <div className="w-20 h-20 rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center mb-4 shadow-lg">
                <div className="icon-layout-dashboard text-slate-400 text-3xl"></div>
              </div>
              <h4 className="text-white font-bold text-lg mb-2">
                Applications
              </h4>
              <p className="text-slate-400 text-sm mb-4">
                Dashboards & Analytics
              </p>
              <div className="text-xs text-slate-500 space-y-1">
                <div>Web/Mobile Apps</div>
                <div>REST/WebSocket API</div>
                <div>Custom Integrations</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center relative z-10">
          <div className="inline-flex items-center px-6 py-3 bg-[var(--bg-card)] border border-slate-700 rounded-full">
            <div className="icon-zap text-[var(--accent)] mr-3"></div>
            <span className="text-slate-300 text-sm font-medium">
              End-to-End Latency: &lt;50ms from sensor to dashboard
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductsPage() {
  return (
    <Layout activePage="products">
      <ProductHero />

      <ProductSection
        id="stream"
        title="IndusStream"
        subtitle="Enterprise MQTT Broker"
        icon="icon-radio"
        stats={[
          { value: "10M+", label: "Messages/Sec" },
          { value: "<5ms", label: "Latency" },
          { value: "99.99%", label: "Uptime" },
        ]}
        features={[
          {
            title: "High Availability Clustering",
            desc: "Distributed architecture with automatic failover. No single point of failure ensures continuous operation even during node maintenance or unexpected outages.",
          },
          {
            title: "Zero Data Loss Guarantee",
            desc: "Persistent sessions and durable message queues ensure delivery even after network disconnects. QoS 2 support for critical commands and alerts.",
          },
          {
            title: "Unstable Network Resilience",
            desc: "Optimized for challenging industrial environments with spotty factory WiFi, cellular dead zones, and intermittent connectivity issues.",
          },
          {
            title: "Advanced Topic Management",
            desc: "Wildcard subscriptions, hierarchical namespaces, and intelligent routing for complex factory floor topologies.",
          },
        ]}
        useCases={[
          "Real-time Monitoring",
          "Remote Control",
          "Predictive Maintenance",
          "Edge Computing",
        ]}
      />

      <ProductSection
        id="store"
        title="IndusStore"
        subtitle="Industrial Time-Series Database"
        icon="icon-database"
        align="right"
        stats={[
          { value: "1B+", label: "Points/Day" },
          { value: "90%", label: "Compression" },
          { value: "<100ms", label: "Query Time" },
        ]}
        features={[
          {
            title: "Optimized for High-Frequency Telemetry",
            desc: "Purpose-built for industrial data patterns. Ingest millions of time-stamped measurements per second with automatic indexing and intelligent compression algorithms.",
          },
          {
            title: "Lightning Fast Historical Queries",
            desc: "Retrieve months or years of sensor data in milliseconds. Downsampling and aggregation functions built-in for real-time dashboards and trend analysis.",
          },
          {
            title: "ML/AI Pipeline Ready",
            desc: "Native integration with TensorFlow, PyTorch, and popular data science tools. Export to Parquet, CSV, or stream directly to your machine learning models.",
          },
          {
            title: "Automated Data Retention Policies",
            desc: "Configure granular retention rules by sensor type, criticality, or regulation requirements. Automatic archival to cold storage.",
          },
        ]}
        useCases={[
          "Historical Analysis",
          "Predictive Analytics",
          "Compliance Reporting",
          "Digital Twin Modeling",
        ]}
      />

      <ProductSection
        id="connect"
        title="IndusConnect"
        subtitle="Secure API Gateway & Authentication Hub"
        icon="icon-router"
        stats={[
          { value: "TLS 1.3", label: "Encryption" },
          { value: "Multi", label: "Tenancy" },
          { value: "RBAC", label: "Access Control" },
        ]}
        features={[
          {
            title: "REST & WebSocket APIs",
            desc: "Modern RESTful endpoints and real-time WebSocket connections for web applications, mobile apps, and third-party integrations. Auto-generated API documentation.",
          },
          {
            title: "Military-Grade Security",
            desc: "TLS 1.3 encryption, mutual TLS (mTLS) for device authentication, OAuth 2.0 + OpenID Connect support. Regular penetration testing and security audits.",
          },
          {
            title: "Multi-Tenant Architecture",
            desc: "Logical data isolation for different factory lines, business units, or external clients. White-label customization options for system integrators.",
          },
          {
            title: "Rate Limiting & DDoS Protection",
            desc: "Intelligent traffic shaping and anomaly detection to protect your infrastructure from abuse and ensure fair resource allocation.",
          },
        ]}
        useCases={[
          "Mobile Apps",
          "Web Dashboards",
          "Partner Integrations",
          "White-Label Solutions",
        ]}
      />

      <DataFlowDiagram />

      {/* Trust & Compliance Section */}
      <section className="py-14 bg-[var(--bg-dark)] border-t border-slate-800 relative overflow-hidden">
        {/* Hexagon pattern background */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'url("data:image/svg+xml,%3Csvg width="28" height="49" viewBox="0 0 28 49" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%234682B4" fill-opacity="1" fill-rule="evenodd"%3E%3Cpath d="M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.9v12.7l10.99 6.34 11-6.35V17.9l-11-6.34L3 17.9zM0 15l12.98-7.5V0h-2v6.35L0 12.69v2.3zm0 18.5L12.98 41v8h-2v-6.85L0 35.81v-2.3zM15 0v7.5L27.99 15H28v-2.31h-.01L17 6.35V0h-2zm0 49v-8l12.99-7.5H28v2.31h-.01L17 42.15V49h-2z"/%3E%3C/g%3E%3C/svg%3E")',
              backgroundSize: "28px 49px",
            }}
          ></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-4">
              Enterprise-Ready From Day One
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Built with security, compliance, and scalability at the core.
              Trusted by manufacturers worldwide.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-5 bg-[var(--bg-card)] border border-slate-700 rounded-sm hover:border-[var(--primary)] transition-colors hover:shadow-lg hover:shadow-[var(--primary)]/10">
              <div className="icon-shield-check text-[var(--accent)] text-4xl mb-3 mx-auto"></div>
              <h4 className="text-white font-bold text-sm mb-2">
                SOC 2 Type II
              </h4>
              <p className="text-slate-500 text-xs">Certified Compliant</p>
            </div>
            <div className="text-center p-5 bg-[var(--bg-card)] border border-slate-700 rounded-sm hover:border-[var(--primary)] transition-colors hover:shadow-lg hover:shadow-[var(--primary)]/10">
              <div className="icon-lock text-[var(--accent)] text-4xl mb-3 mx-auto"></div>
              <h4 className="text-white font-bold text-sm mb-2">ISO 27001</h4>
              <p className="text-slate-500 text-xs">Information Security</p>
            </div>
            <div className="text-center p-5 bg-[var(--bg-card)] border border-slate-700 rounded-sm hover:border-[var(--primary)] transition-colors hover:shadow-lg hover:shadow-[var(--primary)]/10">
              <div className="icon-file-check text-[var(--accent)] text-4xl mb-3 mx-auto"></div>
              <h4 className="text-white font-bold text-sm mb-2">GDPR Ready</h4>
              <p className="text-slate-500 text-xs">Data Privacy</p>
            </div>
            <div className="text-center p-5 bg-[var(--bg-card)] border border-slate-700 rounded-sm hover:border-[var(--primary)] transition-colors hover:shadow-lg hover:shadow-[var(--primary)]/10">
              <div className="icon-headphones text-[var(--accent)] text-4xl mb-3 mx-auto"></div>
              <h4 className="text-white font-bold text-sm mb-2">
                24/7 Support
              </h4>
              <p className="text-slate-500 text-xs">Enterprise Plans</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIgLz48L3N2Zz4=')]"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Join leading manufacturers who've reduced downtime by 40% and
            increased efficiency with real-time insights.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="contact.html"
              className="btn bg-white text-[var(--primary)] hover:bg-slate-100 font-bold text-lg shadow-lg"
            >
              Talk to an Engineer
              <span className="icon-arrow-right ml-2"></span>
            </a>
            <a
              href="pricing.html"
              className="btn border-2 border-white text-white hover:bg-white hover:text-[var(--primary)] font-bold text-lg transition-all duration-300"
            >
              View Pricing Plans
            </a>
          </div>
          <p className="text-blue-200 text-sm mt-6">
            <span className="icon-check-circle inline-block mr-1"></span>
            Free developer tier available • No credit card required
          </p>
        </div>
      </section>
    </Layout>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <ErrorBoundary>
    <ProductsPage />
  </ErrorBoundary>,
);
