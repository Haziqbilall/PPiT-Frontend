function Header({ activePage }) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-[var(--bg-dark)]/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div
            className="flex-shrink-0 flex items-center cursor-pointer"
            onClick={() => (window.location.href = "index.html")}
          >
            <div className="relative w-8 h-8 mr-2">
              <div
                className="absolute inset-0 icon-settings text-[var(--primary)] text-2xl animate-spin-slow"
                style={{ animationDuration: "10s" }}
              ></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="icon-cloud text-[var(--accent)] text-lg"></div>
              </div>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Indus<span className="text-[var(--accent)]">IoT</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            <a
              href="index.html"
              className={`nav-link ${activePage === "home" ? "active" : ""}`}
            >
              Overview
            </a>
            <a
              href="products.html"
              className={`nav-link ${activePage === "products" ? "active" : ""}`}
            >
              Products
            </a>
            <a
              href="technology.html"
              className={`nav-link ${activePage === "technology" ? "active" : ""}`}
            >
              Technology
            </a>
            <a
              href="pricing.html"
              className={`nav-link ${activePage === "pricing" ? "active" : ""}`}
            >
              Pricing
            </a>
            <a
              href="privacy.html"
              className={`nav-link ${activePage === "privacy" ? "active" : ""}`}
            >
              Privacy
            </a>
            <a
              href="terms.html"
              className={`nav-link ${activePage === "terms" ? "active" : ""}`}
            >
              Terms
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-300 hover:text-white focus:outline-none transition-colors duration-300"
            >
              {isMenuOpen ? (
                <div className="icon-x text-2xl"></div>
              ) : (
                <div className="icon-menu text-2xl"></div>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[var(--bg-card)] border-b border-slate-700 animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a
              href="index.html"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-slate-700 transition-colors duration-300"
            >
              Overview
            </a>
            <a
              href="products.html"
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-700 transition-all duration-300"
            >
              Products
            </a>
            <a
              href="technology.html"
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-700 transition-all duration-300"
            >
              Technology
            </a>
            <a
              href="pricing.html"
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-700 transition-all duration-300"
            >
              Pricing
            </a>
            <a
              href="privacy.html"
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-700 transition-all duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="terms.html"
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-700 transition-all duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
