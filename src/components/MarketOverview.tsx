"use client";

import type { MarketAsset } from "@/app/api/market-data/route";

interface MarketOverviewProps {
  assets: MarketAsset[];
}

const assetIcons: Record<string, string> = {
  "XAU/USD": "🥇",
  "XAG/USD": "🥈",
  "WTI/USD": "🛢️",
  "XCU/USD": "🔶",
  "ZW/USD": "🌾",
  "EUR/USD": "🇪🇺",
  "GBP/USD": "🇬🇧",
  "USD/JPY": "🇯🇵",
  "USD/CHF": "🇨🇭",
  "AUD/USD": "🇦🇺",
};

export default function MarketOverview({ assets }: MarketOverviewProps) {
  const commodities = assets.filter((a) => a.type === "commodity");
  const forex = assets.filter((a) => a.type === "forex");

  const formatPrice = (asset: MarketAsset) => {
    if (asset.type === "forex" && asset.price < 10) {
      return asset.price.toFixed(4);
    }
    return asset.price.toFixed(2);
  };

  const formatVolume = (vol: number) => {
    if (vol >= 1000000) return `${(vol / 1000000).toFixed(1)}M`;
    if (vol >= 1000) return `${(vol / 1000).toFixed(0)}K`;
    return vol.toString();
  };

  const AssetCard = ({ asset }: { asset: MarketAsset }) => {
    const isPositive = asset.changePct >= 0;
    return (
      <div
        className="trading-card p-3 cursor-pointer"
        style={{
          borderLeft: `3px solid ${isPositive ? "#10b981" : "#ef4444"}`,
        }}
      >
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">{assetIcons[asset.symbol] || "📊"}</span>
            <div>
              <div className="text-xs font-bold" style={{ color: "#e2e8f0" }}>
                {asset.symbol}
              </div>
              <div className="text-xs" style={{ color: "#475569" }}>
                {asset.name}
              </div>
            </div>
          </div>
          <div
            className="text-xs px-2 py-0.5 rounded-full font-medium"
            style={{
              background: isPositive ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)",
              color: isPositive ? "#10b981" : "#ef4444",
            }}
          >
            {isPositive ? "▲" : "▼"} {Math.abs(asset.changePct).toFixed(2)}%
          </div>
        </div>

        <div
          className="text-xl font-bold font-mono-num"
          style={{
            color: "#e2e8f0",
            fontFamily: "var(--font-geist-mono)",
          }}
        >
          {formatPrice(asset)}
        </div>

        <div className="flex items-center justify-between mt-2">
          <div className="text-xs" style={{ color: "#475569" }}>
            <span>H: </span>
            <span style={{ color: "#94a3b8" }}>{formatPrice({ ...asset, price: asset.high24h })}</span>
            <span className="mx-1">|</span>
            <span>L: </span>
            <span style={{ color: "#94a3b8" }}>{formatPrice({ ...asset, price: asset.low24h })}</span>
          </div>
          <div className="text-xs" style={{ color: "#475569" }}>
            Vol: <span style={{ color: "#94a3b8" }}>{formatVolume(asset.volume)}</span>
          </div>
        </div>

        {/* Mini price bar */}
        <div className="mt-2 prob-bar">
          <div
            className="prob-fill"
            style={{
              width: `${((asset.price - asset.low24h) / (asset.high24h - asset.low24h)) * 100}%`,
              background: isPositive
                ? "linear-gradient(90deg, #10b981, #34d399)"
                : "linear-gradient(90deg, #ef4444, #f87171)",
            }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="trading-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold" style={{ color: "#e2e8f0" }}>
          📊 Resumen de Mercado
        </h2>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
          <span className="text-xs" style={{ color: "#10b981" }}>
            EN VIVO
          </span>
        </div>
      </div>

      {/* Commodities */}
      <div className="mb-4">
        <h3 className="text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "#475569" }}>
          Commodities
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2">
          {commodities.map((asset) => (
            <AssetCard key={asset.symbol} asset={asset} />
          ))}
        </div>
      </div>

      {/* Forex */}
      <div>
        <h3 className="text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "#475569" }}>
          Divisas (Forex)
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2">
          {forex.map((asset) => (
            <AssetCard key={asset.symbol} asset={asset} />
          ))}
        </div>
      </div>
    </div>
  );
}
