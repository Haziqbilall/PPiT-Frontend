function Footer() {
  return (
    <footer className="bg-[var(--bg-card)] border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Adjusted to 3 columns for better spacing after removing Connect column */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Brand & Social */}
          <div className="col-span-1">
            <div className="flex items-center mb-4">
              <div className="relative w-6 h-6 mr-2">
                <div className="absolute inset-0 icon-settings text-[var(--primary)] text-xl"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="icon-cloud text-[var(--accent)] text-xs"></div>
                </div>
              </div>
              <span className="text-lg font-bold text-white">
                Indus<span className="text-[var(--accent)]">IoT</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              The digital backbone of industrial transformation. Secure,
              scalable PaaS for Industry 4.0.
            </p>
          </div>

          {/* Column 2: Products - Centered/Aligned */}
          <div className="md:pl-12">
            <h3 className="text-white font-semibold mb-4 uppercase text-xs tracking-wider">
              Product
            </h3>
            <ul className="space-y-3">
              {/* Updated hrefs to point to specific sections */}
              <li>
                <a
                  href="products.html#stream"
                  className="text-slate-400 hover:text-[var(--accent)] text-sm transition-colors duration-300"
                >
                  IndusStream
                </a>
              </li>
              <li>
                <a
                  href="products.html#store"
                  className="text-slate-400 hover:text-[var(--accent)] text-sm transition-colors duration-300"
                >
                  IndusStore
                </a>
              </li>
              <li>
                <a
                  href="products.html#connect"
                  className="text-slate-400 hover:text-[var(--accent)] text-sm transition-colors duration-300"
                >
                  IndusConnect
                </a>
              </li>
              <li>
                <a
                  href="pricing.html"
                  className="text-slate-400 hover:text-[var(--accent)] text-sm transition-colors duration-300"
                >
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Company - Right aligned/Standard */}
          <div>
            <h3 className="text-white font-semibold mb-4 uppercase text-xs tracking-wider">
              Company
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="index.html#about"
                  className="text-slate-400 hover:text-[var(--accent)] text-sm transition-colors duration-300"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="index.html#leadership"
                  className="text-slate-400 hover:text-[var(--accent)] text-sm transition-colors duration-300"
                >
                  Leadership
                </a>
              </li>
              <li>
                <a
                  href="contact.html"
                  className="text-slate-400 hover:text-[var(--accent)] text-sm transition-colors duration-300"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-[var(--accent)] text-sm transition-colors duration-300"
                >
                  Careers
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 text-sm">
            © 2026 IndusIoT Platform. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a
              href="privacy.html"
              className="text-slate-500 hover:text-white text-sm transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="terms.html"
              className="text-slate-500 hover:text-white text-sm transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
