"use client";

import { useState, type FormEvent } from "react";

export default function EmailSubscribe() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    // Simulated — replace with your API endpoint
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1000);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {status === "success" ? (
        <div className="text-center py-4 px-6 rounded-xl bg-accent/10 border border-accent/20">
          <p className="text-accent font-semibold">You&apos;re on the list.</p>
          <p className="text-muted text-sm mt-1">
            We&apos;ll let you know when CLAWBOX drops.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 px-5 py-3.5 rounded-xl bg-surface border border-border text-foreground placeholder:text-muted text-sm focus:outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/20 transition-all"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="px-6 py-3.5 rounded-xl bg-accent text-background font-semibold text-sm tracking-wide hover:bg-accent-dim transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            {status === "loading" ? "..." : "Notify Me"}
          </button>
        </form>
      )}
    </div>
  );
}
