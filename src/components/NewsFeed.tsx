"use client";

import { useState } from "react";
import { formatRelativeTime } from "@/lib/utils";
import type { NewsItem, EconomicEvent } from "@/app/api/news/route";

interface NewsFeedProps {
  news: NewsItem[];
  economicEvents: EconomicEvent[];
  now: number;
}

export default function NewsFeed({ news, economicEvents, now }: NewsFeedProps) {
  const [activeTab, setActiveTab] = useState<"news" | "calendar">("news");

  const formatTime = (timestamp: string) => formatRelativeTime(timestamp, now);

  const getSentimentIcon = (sentiment: NewsItem["sentiment"]) => {
    if (sentiment === "positive") return "📈";
    if (sentiment === "negative") return "📉";
    return "➡️";
  };

  const getSentimentColor = (sentiment: NewsItem["sentiment"]) => {
    if (sentiment === "positive") return "#10b981";
    if (sentiment === "negative") return "#ef4444";
    return "#94a3b8";
  };

  const getImpactColor = (impact: string) => {
    if (impact === "high") return "#ef4444";
    if (impact === "medium") return "#f59e0b";
    return "#10b981";
  };

  const getImpactLabel = (impact: string) => {
    if (impact === "high") return "ALTO";
    if (impact === "medium") return "MEDIO";
    return "BAJO";
  };

  return (
    <div className="trading-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold" style={{ color: "#e2e8f0" }}>
          📰 Noticias & Calendario
        </h2>
        <div className="flex rounded-lg overflow-hidden" style={{ border: "1px solid #1e2d45" }}>
          <button
            className="px-3 py-1 text-xs font-medium transition-colors"
            style={{
              background: activeTab === "news" ? "#1e40af" : "transparent",
              color: activeTab === "news" ? "white" : "#94a3b8",
            }}
            onClick={() => setActiveTab("news")}
          >
            Noticias
          </button>
          <button
            className="px-3 py-1 text-xs font-medium transition-colors"
            style={{
              background: activeTab === "calendar" ? "#1e40af" : "transparent",
              color: activeTab === "calendar" ? "white" : "#94a3b8",
            }}
            onClick={() => setActiveTab("calendar")}
          >
            Calendario
          </button>
        </div>
      </div>

      {activeTab === "news" && (
        <div className="space-y-3">
          {news.map((item) => {
            const sentimentColor = getSentimentColor(item.sentiment);
            const impactColor = getImpactColor(item.impact);

            return (
              <div
                key={item.id}
                className="rounded-xl p-3 cursor-pointer transition-all"
                style={{
                  background: "#0f1629",
                  border: "1px solid #1e2d45",
                  borderLeft: `3px solid ${sentimentColor}`,
                }}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-start gap-2">
                    <span className="text-base mt-0.5">{getSentimentIcon(item.sentiment)}</span>
                    <div>
                      <div className="text-xs font-semibold leading-tight" style={{ color: "#e2e8f0" }}>
                        {item.title}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs" style={{ color: "#475569" }}>
                          {item.source}
                        </span>
                        <span className="text-xs" style={{ color: "#475569" }}>
                          ·
                        </span>
                        <span className="text-xs" style={{ color: "#475569" }}>
                          {formatTime(item.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span
                      className="text-xs px-1.5 py-0.5 rounded font-bold"
                      style={{
                        background: `${impactColor}22`,
                        color: impactColor,
                        border: `1px solid ${impactColor}44`,
                      }}
                    >
                      {getImpactLabel(item.impact)}
                    </span>
                    <span
                      className="text-xs px-1.5 py-0.5 rounded"
                      style={{
                        background: "rgba(139,92,246,0.15)",
                        color: "#a78bfa",
                      }}
                    >
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-xs leading-relaxed mb-2" style={{ color: "#94a3b8" }}>
                  {item.summary}
                </p>

                {/* Sentiment Score */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs" style={{ color: "#475569" }}>
                      Sentimiento:
                    </span>
                    <div className="flex items-center gap-1">
                      <div
                        className="w-16 h-1.5 rounded-full overflow-hidden"
                        style={{ background: "#1e2d45" }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.abs(item.sentimentScore) * 100}%`,
                            background: sentimentColor,
                            marginLeft: item.sentimentScore < 0 ? "auto" : "0",
                          }}
                        />
                      </div>
                      <span
                        className="text-xs font-mono-num font-medium"
                        style={{ color: sentimentColor, fontFamily: "var(--font-geist-mono)" }}
                      >
                        {item.sentimentScore > 0 ? "+" : ""}
                        {item.sentimentScore.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Affected Assets */}
                  <div className="flex gap-1">
                    {item.affectedAssets.slice(0, 3).map((asset) => (
                      <span
                        key={asset}
                        className="text-xs px-1.5 py-0.5 rounded"
                        style={{
                          background: "rgba(6,182,212,0.1)",
                          color: "#06b6d4",
                          border: "1px solid rgba(6,182,212,0.2)",
                        }}
                      >
                        {asset}
                      </span>
                    ))}
                    {item.affectedAssets.length > 3 && (
                      <span className="text-xs" style={{ color: "#475569" }}>
                        +{item.affectedAssets.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === "calendar" && (
        <div className="space-y-2">
          <div
            className="text-xs p-2 rounded-lg mb-3"
            style={{
              background: "rgba(245,158,11,0.08)",
              border: "1px solid rgba(245,158,11,0.2)",
              color: "#94a3b8",
            }}
          >
            ⚠️ Los eventos de alto impacto pueden generar alta volatilidad. El sistema ajusta automáticamente
            el tamaño de posición antes de estos eventos.
          </div>

          {economicEvents.map((event) => {
            const impactColor = getImpactColor(event.impact);
            const hasActual = event.actual !== null;
            const isBeat =
              hasActual && event.forecast
                ? parseFloat(event.actual!) > parseFloat(event.forecast)
                : null;

            return (
              <div
                key={event.id}
                className="rounded-xl p-3"
                style={{
                  background: "#0f1629",
                  border: "1px solid #1e2d45",
                  borderLeft: `3px solid ${impactColor}`,
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <span className="text-base">{event.flag}</span>
                    <div>
                      <div className="text-xs font-semibold" style={{ color: "#e2e8f0" }}>
                        {event.name}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs" style={{ color: "#475569" }}>
                          {event.country}
                        </span>
                        <span className="text-xs" style={{ color: "#475569" }}>
                          ·
                        </span>
                        <span className="text-xs font-mono-num" style={{ color: "#94a3b8" }}>
                          {event.time}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span
                    className="text-xs px-1.5 py-0.5 rounded font-bold shrink-0"
                    style={{
                      background: `${impactColor}22`,
                      color: impactColor,
                      border: `1px solid ${impactColor}44`,
                    }}
                  >
                    {getImpactLabel(event.impact)}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-2">
                  <div className="text-center">
                    <div className="text-xs" style={{ color: "#475569" }}>
                      Pronóstico
                    </div>
                    <div
                      className="text-xs font-bold font-mono-num"
                      style={{ color: "#94a3b8", fontFamily: "var(--font-geist-mono)" }}
                    >
                      {event.forecast || "—"}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs" style={{ color: "#475569" }}>
                      Anterior
                    </div>
                    <div
                      className="text-xs font-bold font-mono-num"
                      style={{ color: "#94a3b8", fontFamily: "var(--font-geist-mono)" }}
                    >
                      {event.previous || "—"}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs" style={{ color: "#475569" }}>
                      Actual
                    </div>
                    <div
                      className="text-xs font-bold font-mono-num"
                      style={{
                        color: hasActual ? (isBeat ? "#10b981" : "#ef4444") : "#475569",
                        fontFamily: "var(--font-geist-mono)",
                      }}
                    >
                      {event.actual || "Pendiente"}
                    </div>
                  </div>
                </div>

                {/* Affected assets */}
                <div className="flex gap-1 mt-2">
                  {event.affectedAssets.map((asset) => (
                    <span
                      key={asset}
                      className="text-xs px-1.5 py-0.5 rounded"
                      style={{
                        background: "rgba(6,182,212,0.1)",
                        color: "#06b6d4",
                        border: "1px solid rgba(6,182,212,0.2)",
                      }}
                    >
                      {asset}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
