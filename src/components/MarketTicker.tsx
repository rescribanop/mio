"use client";

import type { MarketAsset } from "@/app/api/market-data/route";

interface MarketTickerProps {
  assets: MarketAsset[];
}

export default function MarketTicker({ assets }: MarketTickerProps) {
  const formatPrice = (asset: MarketAsset) => {
    if (asset.type === "forex" && asset.price < 10) {
      return asset.price.toFixed(4);
    }
    return asset.price.toFixed(2);
  };

  const tickerItems = [...assets, ...assets]; // duplicate for seamless loop

  return (
    <div
      className="overflow-hidden py-2 px-0"
      style={{
        background: "#0f1629",
        borderBottom: "1px solid #1e2d45",
      }}
    >
      <div className="flex ticker-scroll gap-0">
        {tickerItems.map((asset, index) => (
          <div
            key={`${asset.symbol}-${index}`}
            className="flex items-center gap-2 px-6 whitespace-nowrap"
            style={{ borderRight: "1px solid #1e2d45" }}
          >
            <span className="text-xs font-bold" style={{ color: "#94a3b8" }}>
              {asset.symbol}
            </span>
            <span
              className="text-xs font-mono-num font-semibold"
              style={{
                color: "#e2e8f0",
                fontFamily: "var(--font-geist-mono)",
              }}
            >
              {formatPrice(asset)}
            </span>
            <span
              className="text-xs font-mono-num font-medium"
              style={{
                color: asset.changePct >= 0 ? "#10b981" : "#ef4444",
                fontFamily: "var(--font-geist-mono)",
              }}
            >
              {asset.changePct >= 0 ? "▲" : "▼"} {Math.abs(asset.changePct).toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
