"use client";

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            {/* Paw */}
            <ellipse cx="14" cy="17" rx="7" ry="6" fill="#c8ff00" opacity="0.9" />
            <circle cx="6" cy="8" r="3.5" fill="#c8ff00" opacity="0.9" />
            <circle cx="14" cy="5" r="3.5" fill="#c8ff00" opacity="0.9" />
            <circle cx="22" cy="8" r="3.5" fill="#c8ff00" opacity="0.9" />
          </svg>
          <span className="font-bold text-lg tracking-wider">CLAWBOX</span>
        </a>

        {/* Links */}
        <div className="hidden sm:flex items-center gap-8 text-sm text-muted">
          <a href="#products" className="hover:text-foreground transition-colors">
            Products
          </a>
          <a href="#about" className="hover:text-foreground transition-colors">
            About
          </a>
          <a href="#subscribe" className="hover:text-foreground transition-colors">
            Subscribe
          </a>
        </div>

        {/* CTA */}
        <a
          href="#products"
          className="px-5 py-2 rounded-full bg-accent text-background text-sm font-semibold hover:bg-accent-dim transition-all duration-300 hover:scale-[1.02]"
        >
          Reserve
        </a>
      </div>
    </nav>
  );
}
