"use client";

import { formatRelativeTime } from "@/lib/utils";
import type { WhaleAlert } from "@/app/api/signals/route";

interface WhaleDetectorProps {
  alerts: WhaleAlert[];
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
};

export default function WhaleDetector({ alerts, now }: WhaleDetectorProps) {
  const formatTime = (timestamp: string) => formatRelativeTime(timestamp, now);

  const formatVolume = (vol: number) => {
    if (vol >= 1000000) return `${(vol / 1000000).toFixed(1)}M`;
    if (vol >= 1000) return `${(vol / 1000).toFixed(0)}K`;
    return vol.toString();
  };

  return (
    <div className="trading-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold" style={{ color: "#e2e8f0" }}>
          🐋 Detector de Ballenas
        </h2>
        <div
          className="text-xs px-2 py-0.5 rounded-full font-medium"
          style={{ background: "rgba(139,92,246,0.15)", color: "#8b5cf6" }}
        >
          Flujo de Capital
        </div>
      </div>

      {/* Explanation */}
      <div
        className="text-xs p-3 rounded-lg mb-4"
        style={{
          background: "rgba(139,92,246,0.08)",
          border: "1px solid rgba(139,92,246,0.2)",
          color: "#94a3b8",
        }}
      >
        <strong style={{ color: "#a78bfa" }}>¿Qué son las ballenas?</strong> Grandes instituciones o
        inversores que mueven volúmenes inusuales de capital. Su actividad puede anticipar movimientos
        de mercado en las próximas 6-24 horas.
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => {
          const isAccumulation = alert.type === "accumulation";
          const color = isAccumulation ? "#10b981" : "#ef4444";
          const bgColor = isAccumulation ? "rgba(16,185,129,0.08)" : "rgba(239,68,68,0.08)";
          const borderColor = isAccumulation ? "rgba(16,185,129,0.25)" : "rgba(239,68,68,0.25)";

          return (
            <div
              key={alert.id}
              className="rounded-xl p-3"
              style={{ background: bgColor, border: `1px solid ${borderColor}` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{assetIcons[alert.asset] || "📊"}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold" style={{ color: "#e2e8f0" }}>
                        {alert.asset}
                      </span>
                      <span
                        className="text-xs px-2 py-0.5 rounded font-bold"
                        style={{
                          background: isAccumulation ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)",
                          color,
                          border: `1px solid ${isAccumulation ? "rgba(16,185,129,0.4)" : "rgba(239,68,68,0.4)"}`,
                        }}
                      >
                        {isAccumulation ? "🐋 ACUMULACIÓN" : "🐋 DISTRIBUCIÓN"}
                      </span>
                    </div>
                    <div className="text-xs" style={{ color: "#475569" }}>
                      {alert.assetName} · {formatTime(alert.timestamp)}
                    </div>
                  </div>
                </div>

                {/* Confidence */}
                <div className="text-right">
                  <div
                    className="text-lg font-bold font-mono-num"
                    style={{ color, fontFamily: "var(--font-geist-mono)" }}
                  >
                    {alert.confidence}%
                  </div>
                  <div className="text-xs" style={{ color: "#475569" }}>
                    confianza
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 mb-2">
                <div
                  className="rounded-lg p-2 text-center"
                  style={{ background: "rgba(0,0,0,0.3)" }}
                >
                  <div className="text-xs" style={{ color: "#475569" }}>
                    Volumen
                  </div>
                  <div
                    className="text-sm font-bold font-mono-num"
                    style={{ color: "#e2e8f0", fontFamily: "var(--font-geist-mono)" }}
                  >
                    {formatVolume(alert.volume)}
                  </div>
                </div>
                <div
                  className="rounded-lg p-2 text-center"
                  style={{ background: "rgba(0,0,0,0.3)" }}
                >
                  <div className="text-xs" style={{ color: "#475569" }}>
                    vs Promedio
                  </div>
                  <div
                    className="text-sm font-bold"
                    style={{ color: "#f59e0b" }}
                  >
                    ×{alert.volumeMultiplier}
                  </div>
                </div>
                <div
                  className="rounded-lg p-2 text-center"
                  style={{ background: "rgba(0,0,0,0.3)" }}
                >
                  <div className="text-xs" style={{ color: "#475569" }}>
                    Capital Est.
                  </div>
                  <div
                    className="text-sm font-bold"
                    style={{ color: "#06b6d4" }}
                  >
                    {alert.estimatedCapital}
                  </div>
                </div>
              </div>

              {/* Timeframe */}
              <div className="text-xs mb-2" style={{ color: "#475569" }}>
                ⏱️ Período: <span style={{ color: "#94a3b8" }}>{alert.timeframe}</span>
              </div>

              {/* Implication */}
              <div
                className="text-xs p-2 rounded-lg"
                style={{
                  background: "rgba(0,0,0,0.2)",
                  color: "#94a3b8",
                  borderLeft: `3px solid ${color}`,
                }}
              >
                💡 {alert.implication}
              </div>

              {/* Volume bar */}
              <div className="mt-2">
                <div className="flex justify-between text-xs mb-1" style={{ color: "#475569" }}>
                  <span>Intensidad del flujo</span>
                  <span style={{ color }}>{Math.min(alert.volumeMultiplier * 20, 100).toFixed(0)}%</span>
                </div>
                <div className="prob-bar">
                  <div
                    className="prob-fill"
                    style={{
                      width: `${Math.min(alert.volumeMultiplier * 20, 100)}%`,
                      background: `linear-gradient(90deg, ${color}66, ${color})`,
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-3 flex items-center gap-4 text-xs" style={{ color: "#475569" }}>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full" style={{ background: "#10b981" }} />
          <span>Acumulación = Posible alza</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full" style={{ background: "#ef4444" }} />
          <span>Distribución = Posible baja</span>
        </div>
      </div>
    </div>
  );
}
