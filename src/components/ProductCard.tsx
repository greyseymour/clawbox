"use client";

import { useState } from "react";
import ClawboxUnit from "./ClawboxUnit";
import type { TierConfig } from "@/lib/tiers";

type PaymentMethod = "usd" | "clawbox";

function PriceDisplay({
  price,
  method,
  color,
}: {
  price: number;
  method: PaymentMethod;
  color: string;
}) {
  if (method === "usd") {
    return (
      <span>
        <span className="text-4xl font-bold" style={{ color }}>
          ${price.toLocaleString()}
        </span>
        <span className="text-muted text-sm ml-1">USD</span>
      </span>
    );
  }
  return (
    <span>
      <span className="text-4xl font-bold" style={{ color }}>
        {price.toLocaleString()}
      </span>
      <span className="text-muted text-sm ml-1">$CLAWBOX</span>
    </span>
  );
}

export default function ProductCard({ config }: { config: TierConfig }) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("usd");

  return (
    <div
      className={`product-card relative rounded-2xl border ${config.borderColor} bg-surface p-8 flex flex-col items-center text-center`}
    >
      {/* Popular badge */}
      {config.popular && (
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase"
          style={{ background: config.color, color: "#050507" }}
        >
          Most Popular
        </div>
      )}

      {/* Hover glow */}
      <div
        className="product-glow absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 pointer-events-none"
        style={{
          boxShadow: `0 0 80px -20px ${config.color}33, inset 0 1px 0 ${config.color}15`,
        }}
      />

      {/* Product visual */}
      <div className="relative mb-6 animate-float-slow">
        <ClawboxUnit tier={config.tier} size={220} />
      </div>

      {/* Tier name */}
      <h3
        className="text-2xl font-bold tracking-widest mb-1"
        style={{ color: config.color }}
      >
        {config.name}
      </h3>
      <p className="text-muted text-sm mb-6">{config.tagline}</p>

      {/* Payment toggle */}
      <div className="flex items-center gap-1 bg-background rounded-full p-1 mb-4 w-full max-w-[240px]">
        <button
          onClick={() => setPaymentMethod("usd")}
          className={`flex-1 py-2 px-3 rounded-full text-xs font-semibold transition-all ${
            paymentMethod === "usd"
              ? "bg-surface-raised text-foreground"
              : "text-muted hover:text-foreground"
          }`}
        >
          Pay in USD
        </button>
        <button
          onClick={() => setPaymentMethod("clawbox")}
          className={`flex-1 py-2 px-3 rounded-full text-xs font-semibold transition-all ${
            paymentMethod === "clawbox"
              ? "bg-surface-raised text-foreground"
              : "text-muted hover:text-foreground"
          }`}
        >
          Pay in $CLAWBOX
        </button>
      </div>

      {/* Price */}
      <div className="mb-6">
        <PriceDisplay
          price={config.price}
          method={paymentMethod}
          color={config.color}
        />
      </div>

      {/* Specs */}
      <ul className="text-sm text-left w-full space-y-3 mb-8 flex-1">
        {config.specs.map((spec) => (
          <li key={spec} className="flex items-start gap-3">
            <svg
              className="w-4 h-4 mt-0.5 flex-shrink-0"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M3 8.5L6.5 12L13 4"
                stroke={config.color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-foreground/80">{spec}</span>
          </li>
        ))}
      </ul>

      {/* Reserve button */}
      <button
        className="w-full py-3.5 rounded-xl font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        style={{
          background: config.color,
          color: "#050507",
        }}
      >
        Reserve — {paymentMethod === "usd" ? `$${config.price.toLocaleString()}` : `${config.price.toLocaleString()} $CLAWBOX`}
      </button>
      <p className="text-muted text-xs mt-3">
        {paymentMethod === "usd"
          ? "Secure checkout via Stripe"
          : "$CLAWBOX on Base network"}
      </p>
    </div>
  );
}
