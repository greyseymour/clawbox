import Nav from "@/components/Nav";
import ProductCard from "@/components/ProductCard";
import { tiers } from "@/lib/tiers";
import EmailSubscribe from "@/components/EmailSubscribe";
import ClawboxUnit from "@/components/ClawboxUnit";

export default function Home() {
  return (
    <>
      <Nav />

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 grid-bg noise overflow-hidden">
        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

        <div className="relative z-10 text-center max-w-3xl mx-auto fade-in-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border text-xs text-muted mb-8 font-mono">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Now accepting reservations
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Your AI.
            <br />
            <span className="gradient-text">Unleashed.</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted max-w-xl mx-auto mb-10 leading-relaxed">
            CLAWBOX is a custom-built desktop unit based on the Mac mini —
            hand-painted, decorated, and pre-loaded with{" "}
            <span className="text-foreground font-medium">OpenClawd</span>.
            Ready to rip out of the box.
          </p>

          {/* Hero CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#products"
              className="px-8 py-4 rounded-xl bg-accent text-background font-semibold text-sm tracking-wide hover:bg-accent-dim transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              View Models
            </a>
            <a
              href="#subscribe"
              className="px-8 py-4 rounded-xl border border-border text-foreground font-semibold text-sm tracking-wide hover:border-accent/30 hover:bg-surface transition-all duration-300"
            >
              Get Notified
            </a>
          </div>
        </div>

        {/* Floating hero unit */}
        <div className="relative z-10 mt-16 animate-float fade-in-up-delay-2">
          <ClawboxUnit tier="prowl" size={320} />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted text-xs">
          <span>Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-muted/50 to-transparent" />
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <section id="about" className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-6">
            Not just a computer.
            <br />
            <span className="text-muted">A statement.</span>
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed mb-16">
            Every CLAWBOX is a Mac mini transformed into something wild — custom
            paint, decorative claw marks, and a glowing LED signature. Inside, it
            runs OpenClawd, giving you a powerful local AI assistant from the
            moment you plug it in. No cloud dependency. No setup headaches. Just
            raw, local intelligence.
          </p>

          {/* Feature grid */}
          <div className="grid sm:grid-cols-3 gap-6 text-left">
            {[
              {
                icon: (
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="#c8ff00" strokeWidth="1.5">
                    <path d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128m0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.764m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                title: "Hand-Crafted",
                desc: "Each unit is individually painted and decorated. No two are exactly alike.",
              },
              {
                icon: (
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="#c8ff00" strokeWidth="1.5">
                    <path d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 0 0 2.25-2.25V6.75a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25Z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                title: "OpenClawd Built-In",
                desc: "Powered by open-source AI. Local inference, no subscriptions, full control.",
              },
              {
                icon: (
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="#c8ff00" strokeWidth="1.5">
                    <path d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                title: "Pay Your Way",
                desc: "Reserve with USD or $CLAWBOX token on Base. Web3 native, fiat friendly.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-2xl bg-surface border border-border hover:border-accent/20 transition-colors"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRODUCTS ─── */}
      <section id="products" className="relative py-32 px-6">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/3 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
              Choose your <span className="gradient-text">predator</span>
            </h2>
            <p className="text-muted text-lg max-w-lg mx-auto">
              Three tiers. Same wild spirit. Pick the CLAWBOX that matches your ambition.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {tiers.map((tier, i) => (
              <div
                key={tier.tier}
                className={`fade-in-up-delay-${i + 1}`}
              >
                <ProductCard config={tier} />
              </div>
            ))}
          </div>

          {/* Token info */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-surface border border-border">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-accent text-[10px] font-bold">$</span>
                </div>
                <span className="text-sm font-medium">$CLAWBOX</span>
              </div>
              <span className="text-muted text-xs">|</span>
              <span className="text-muted text-xs">
                ERC-20 on Base — Token launch coming soon
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SUBSCRIBE ─── */}
      <section id="subscribe" className="relative py-32 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Stay in the loop
          </h2>
          <p className="text-muted text-lg mb-10">
            Get notified when new CLAWBOX editions drop, when $CLAWBOX launches
            on Base, and when reservations open.
          </p>
          <EmailSubscribe />
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-border py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
              <ellipse cx="14" cy="17" rx="7" ry="6" fill="#c8ff00" opacity="0.9" />
              <circle cx="6" cy="8" r="3.5" fill="#c8ff00" opacity="0.9" />
              <circle cx="14" cy="5" r="3.5" fill="#c8ff00" opacity="0.9" />
              <circle cx="22" cy="8" r="3.5" fill="#c8ff00" opacity="0.9" />
            </svg>
            <span className="font-semibold text-sm tracking-wider">CLAWBOX</span>
          </div>
          <p className="text-muted text-xs">
            &copy; {new Date().getFullYear()} CLAWBOX. All rights reserved. Built
            with claws.
          </p>
          <div className="flex items-center gap-6 text-muted text-xs">
            <span>Powered by OpenClawd</span>
            <span>$CLAWBOX on Base</span>
          </div>
        </div>
      </footer>
    </>
  );
}
