"use client";

import { useState } from "react";
import { formatRelativeTime } from "@/lib/utils";
import type { TradingSignal } from "@/app/api/signals/route";

interface TradingSignalsProps {
  signals: TradingSignal[];
  now: number;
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

export default function TradingSignals({ signals, now }: TradingSignalsProps) {
  const [expandedSignal, setExpandedSignal] = useState<string | null>(signals[0]?.id || null);

  const getProbabilityColor = (prob: number) => {
    if (prob >= 75) return "#10b981";
    if (prob >= 60) return "#f59e0b";
    return "#ef4444";
  };

  const getProbabilityLabel = (prob: number) => {
    if (prob >= 75) return "ALTA";
    if (prob >= 60) return "MEDIA";
    return "BAJA";
  };

  const formatPrice = (signal: TradingSignal, price: number) => {
    if (signal.asset.includes("JPY")) return price.toFixed(2);
    if (signal.asset.includes("/") && price < 10) return price.toFixed(4);
    return price.toFixed(2);
  };

  const formatTime = (timestamp: string) => formatRelativeTime(timestamp, now);

  return (
    <div className="trading-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold" style={{ color: "#e2e8f0" }}>
          🎯 Señales de Trading IA
        </h2>
        <div className="flex items-center gap-2">
          <span
            className="text-xs px-2 py-0.5 rounded-full font-medium"
            style={{ background: "rgba(59,130,246,0.15)", color: "#3b82f6" }}
          >
            {signals.length} activas
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {signals.map((signal) => {
          const isExpanded = expandedSignal === signal.id;
          const probColor = getProbabilityColor(signal.probability);
          const isBuy = signal.direction === "BUY";

          return (
            <div
              key={signal.id}
              className="rounded-xl overflow-hidden cursor-pointer transition-all"
              style={{
                background: "#0f1629",
                border: `1px solid ${isExpanded ? (isBuy ? "#10b981" : "#ef4444") : "#1e2d45"}`,
                boxShadow: isExpanded
                  ? `0 0 20px ${isBuy ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)"}`
                  : "none",
              }}
              onClick={() => setExpandedSignal(isExpanded ? null : signal.id)}
            >
              {/* Signal Header */}
              <div className="p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{assetIcons[signal.asset] || "📊"}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold" style={{ color: "#e2e8f0" }}>
                          {signal.asset}
                        </span>
                        <span
                          className="text-xs px-2 py-0.5 rounded font-bold"
                          style={{
                            background: isBuy ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)",
                            color: isBuy ? "#10b981" : "#ef4444",
                            border: `1px solid ${isBuy ? "rgba(16,185,129,0.4)" : "rgba(239,68,68,0.4)"}`,
                          }}
                        >
                          {signal.direction === "BUY" ? "▲ COMPRA" : "▼ VENTA"}
                        </span>
                      </div>
                      <div className="text-xs" style={{ color: "#475569" }}>
                        {signal.assetName} · {formatTime(signal.timestamp)}
                      </div>
                    </div>
                  </div>

                  {/* Probability Badge */}
                  <div className="text-right">
                    <div
                      className="text-2xl font-bold font-mono-num"
                      style={{ color: probColor, fontFamily: "var(--font-geist-mono)" }}
                    >
                      {signal.probability}%
                    </div>
                    <div className="text-xs font-semibold" style={{ color: probColor }}>
                      {getProbabilityLabel(signal.probability)} PROB.
                    </div>
                  </div>
                </div>

                {/* Probability Bar */}
                <div className="mt-2 prob-bar">
                  <div
                    className="prob-fill"
                    style={{
                      width: `${signal.probability}%`,
                      background: `linear-gradient(90deg, ${probColor}88, ${probColor})`,
                    }}
                  />
                </div>

                {/* Key Prices */}
                <div className="grid grid-cols-3 gap-2 mt-3">
                  <div
                    className="rounded-lg p-2 text-center"
                    style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}
                  >
                    <div className="text-xs" style={{ color: "#475569" }}>
                      Entrada
                    </div>
                    <div
                      className="text-sm font-bold font-mono-num"
                      style={{ color: "#3b82f6", fontFamily: "var(--font-geist-mono)" }}
                    >
                      {formatPrice(signal, signal.entryPrice)}
                    </div>
                  </div>
                  <div
                    className="rounded-lg p-2 text-center"
                    style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}
                  >
                    <div className="text-xs" style={{ color: "#475569" }}>
                      Stop Loss
                    </div>
                    <div
                      className="text-sm font-bold font-mono-num"
                      style={{ color: "#ef4444", fontFamily: "var(--font-geist-mono)" }}
                    >
                      {formatPrice(signal, signal.stopLoss)}
                    </div>
                  </div>
                  <div
                    className="rounded-lg p-2 text-center"
                    style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)" }}
                  >
                    <div className="text-xs" style={{ color: "#475569" }}>
                      Take Profit
                    </div>
                    <div
                      className="text-sm font-bold font-mono-num"
                      style={{ color: "#10b981", fontFamily: "var(--font-geist-mono)" }}
                    >
                      {formatPrice(signal, signal.takeProfit)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Expanded Details */}
              {isExpanded && (
                <div
                  className="px-3 pb-3 space-y-3 fade-in-up"
                  style={{ borderTop: "1px solid #1e2d45" }}
                >
                  {/* AI Reasoning */}
                  <div className="pt-3">
                    <div className="text-xs font-semibold mb-2" style={{ color: "#94a3b8" }}>
                      🤖 Análisis IA
                    </div>
                    <div
                      className="text-xs leading-relaxed p-3 rounded-lg"
                      style={{
                        background: "rgba(59,130,246,0.05)",
                        border: "1px solid rgba(59,130,246,0.15)",
                        color: "#94a3b8",
                      }}
                    >
                      {signal.reasoning}
                    </div>
                  </div>

                  {/* Triggers */}
                  <div>
                    <div className="text-xs font-semibold mb-2" style={{ color: "#94a3b8" }}>
                      ⚡ Factores Desencadenantes
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {signal.triggers.map((trigger, i) => (
                        <span
                          key={i}
                          className="text-xs px-2 py-1 rounded-full"
                          style={{
                            background: "rgba(139,92,246,0.15)",
                            color: "#a78bfa",
                            border: "1px solid rgba(139,92,246,0.3)",
                          }}
                        >
                          {trigger}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-2">
                    <div
                      className="rounded-lg p-2 text-center"
                      style={{ background: "#111827", border: "1px solid #1e2d45" }}
                    >
                      <div className="text-xs" style={{ color: "#475569" }}>
                        R/R Ratio
                      </div>
                      <div className="text-sm font-bold" style={{ color: "#f59e0b" }}>
                        1:{signal.riskReward}
                      </div>
                    </div>
                    <div
                      className="rounded-lg p-2 text-center"
                      style={{ background: "#111827", border: "1px solid #1e2d45" }}
                    >
                      <div className="text-xs" style={{ color: "#475569" }}>
                        Tamaño Pos.
                      </div>
                      <div className="text-sm font-bold" style={{ color: "#06b6d4" }}>
                        {signal.positionSize}%
                      </div>
                    </div>
                    <div
                      className="rounded-lg p-2 text-center"
                      style={{ background: "#111827", border: "1px solid #1e2d45" }}
                    >
                      <div className="text-xs" style={{ color: "#475569" }}>
                        Duración Est.
                      </div>
                      <div className="text-sm font-bold" style={{ color: "#e2e8f0" }}>
                        {signal.expectedDuration}
                      </div>
                    </div>
                  </div>

                  {/* Historical basis */}
                  <div
                    className="flex items-center gap-2 p-2 rounded-lg text-xs"
                    style={{
                      background: "rgba(245,158,11,0.08)",
                      border: "1px solid rgba(245,158,11,0.2)",
                      color: "#94a3b8",
                    }}
                  >
                    <span>📚</span>
                    <span>
                      Basado en{" "}
                      <strong style={{ color: "#f59e0b" }}>
                        {signal.historicalSimilarEvents} eventos históricos similares
                      </strong>{" "}
                      con patrones de entrada equivalentes
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      className="flex-1 py-2 rounded-lg text-xs font-bold transition-all"
                      style={{
                        background: isBuy
                          ? "linear-gradient(135deg, #059669, #10b981)"
                          : "linear-gradient(135deg, #dc2626, #ef4444)",
                        color: "white",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {isBuy ? "✅ Ejecutar Compra" : "🔴 Ejecutar Venta"}
                    </button>
                    <button
                      className="px-3 py-2 rounded-lg text-xs font-medium transition-all"
                      style={{
                        background: "#111827",
                        border: "1px solid #1e2d45",
                        color: "#94a3b8",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      📋 Detalles
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
