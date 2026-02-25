"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "./Header";
import MarketTicker from "./MarketTicker";
import MarketOverview from "./MarketOverview";
import TradingSignals from "./TradingSignals";
import WhaleDetector from "./WhaleDetector";
import NewsFeed from "./NewsFeed";
import TechnicalIndicators from "./TechnicalIndicators";
import AIModelStatusPanel from "./AIModelStatus";
import RiskManagement from "./RiskManagement";
import AlertsPanel from "./AlertsPanel";
import type { MarketAsset } from "@/app/api/market-data/route";
import type { NewsItem, EconomicEvent } from "@/app/api/news/route";
import type { TradingSignal, WhaleAlert, AIModelStatus } from "@/app/api/signals/route";

interface DashboardData {
  assets: MarketAsset[];
  news: NewsItem[];
  economicEvents: EconomicEvent[];
  signals: TradingSignal[];
  whaleAlerts: WhaleAlert[];
  aiModelStatus: AIModelStatus;
  lastUpdate: string;
  isConnected: boolean;
  now: number;
}

const REFRESH_INTERVAL = 5000;

async function loadDashboardData(): Promise<DashboardData> {
  const [marketRes, newsRes, signalsRes] = await Promise.all([
    fetch("/api/market-data"),
    fetch("/api/news"),
    fetch("/api/signals"),
  ]);

  const [marketData, newsData, signalsData] = await Promise.all([
    marketRes.json(),
    newsRes.json(),
    signalsRes.json(),
  ]);

  return {
    assets: marketData.assets ?? [],
    news: newsData.news ?? [],
    economicEvents: newsData.economicEvents ?? [],
    signals: signalsData.signals ?? [],
    whaleAlerts: signalsData.whaleAlerts ?? [],
    aiModelStatus: signalsData.aiModelStatus,
    lastUpdate: new Date().toISOString(),
    isConnected: true,
    now: new Date().getTime(),
  };
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState<"overview" | "signals" | "analysis" | "risk">("overview");

  const refresh = useCallback(() => {
    loadDashboardData()
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => {
        setData((prev) => (prev ? { ...prev, isConnected: false } : null));
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [refresh]);

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "#0a0e1a" }}
      >
        <div className="text-center">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
            style={{
              background: "linear-gradient(135deg, #1e40af, #7c3aed)",
              boxShadow: "0 0 40px rgba(59,130,246,0.4)",
            }}
          >
            ⚡
          </div>
          <div className="text-lg font-bold mb-2" style={{ color: "#e2e8f0" }}>
            AlgoTrade AI
          </div>
          <div className="text-sm mb-4" style={{ color: "#475569" }}>
            Inicializando sistema de trading...
          </div>
          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full pulse-dot" style={{ background: "#3b82f6" }} />
            <div
              className="w-2 h-2 rounded-full pulse-dot"
              style={{ background: "#3b82f6", animationDelay: "0.2s" }}
            />
            <div
              className="w-2 h-2 rounded-full pulse-dot"
              style={{ background: "#3b82f6", animationDelay: "0.4s" }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const navItems = [
    { id: "overview", label: "📊 Resumen", desc: "Mercados en vivo" },
    { id: "signals", label: "🎯 Señales IA", desc: "Recomendaciones" },
    { id: "analysis", label: "📈 Análisis", desc: "Técnico & Noticias" },
    { id: "risk", label: "🛡️ Riesgo", desc: "Gestión & Alertas" },
  ] as const;

  return (
    <div className="min-h-screen" style={{ background: "#0a0e1a" }}>
      <Header lastUpdate={data.lastUpdate} isConnected={data.isConnected} />
      <MarketTicker assets={data.assets} />

      {/* Navigation */}
      <div
        className="sticky top-[73px] z-40 px-4 py-2"
        style={{ background: "#0a0e1a", borderBottom: "1px solid #1e2d45" }}
      >
        <div className="max-w-screen-2xl mx-auto flex items-center gap-2 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all"
              style={{
                background: activeView === item.id ? "rgba(59,130,246,0.15)" : "transparent",
                color: activeView === item.id ? "#3b82f6" : "#94a3b8",
                border: `1px solid ${activeView === item.id ? "rgba(59,130,246,0.3)" : "transparent"}`,
              }}
              onClick={() => setActiveView(item.id)}
            >
              {item.label}
              <span className="text-xs hidden sm:inline" style={{ color: "#475569" }}>
                {item.desc}
              </span>
            </button>
          ))}

          <div className="ml-auto flex items-center gap-2 text-xs" style={{ color: "#475569" }}>
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
            <span>Actualización cada 5s</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-screen-2xl mx-auto px-4 py-4">
        {/* Overview Tab */}
        {activeView === "overview" && (
          <div className="space-y-4 fade-in-up">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <StatCard
                icon="🎯"
                label="Señales Activas"
                value={data.signals.filter((s) => s.status === "active").length.toString()}
                sub="en tiempo real"
                color="#3b82f6"
              />
              <StatCard
                icon="🐋"
                label="Alertas Ballenas"
                value={data.whaleAlerts.length.toString()}
                sub="últimas 24h"
                color="#8b5cf6"
              />
              <StatCard
                icon="🤖"
                label="Precisión IA (7d)"
                value={`${data.aiModelStatus.accuracy7d.toFixed(1)}%`}
                sub={`Win Rate: ${data.aiModelStatus.winRate.toFixed(1)}%`}
                color="#10b981"
              />
              <StatCard
                icon="📰"
                label="Noticias Analizadas"
                value={data.news.length.toString()}
                sub="alto impacto"
                color="#f59e0b"
              />
            </div>
            <MarketOverview assets={data.assets} />
          </div>
        )}

        {/* Signals Tab */}
        {activeView === "signals" && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 fade-in-up">
            <TradingSignals signals={data.signals} now={data.now} />
            <WhaleDetector alerts={data.whaleAlerts} now={data.now} />
          </div>
        )}

        {/* Analysis Tab */}
        {activeView === "analysis" && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 fade-in-up">
            <NewsFeed news={data.news} economicEvents={data.economicEvents} now={data.now} />
            <div className="space-y-4">
              <TechnicalIndicators signals={data.signals} />
              <AIModelStatusPanel status={data.aiModelStatus} />
            </div>
          </div>
        )}

        {/* Risk Tab */}
        {activeView === "risk" && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 fade-in-up">
            <RiskManagement signals={data.signals} />
            <AlertsPanel now={data.now} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer
        className="mt-8 px-4 py-4 text-center text-xs"
        style={{ borderTop: "1px solid #1e2d45", color: "#475569" }}
      >
        <div className="max-w-screen-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>⚡ AlgoTrade AI — Sistema de Trading Algorítmico con Inteligencia Artificial</span>
          <span style={{ color: "#1e2d45" }}>
            ⚠️ Solo para fines educativos. No constituye asesoramiento financiero.
          </span>
        </div>
      </footer>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
  color,
}: {
  icon: string;
  label: string;
  value: string;
  sub: string;
  color: string;
}) {
  return (
    <div className="trading-card p-4" style={{ borderLeft: `3px solid ${color}` }}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs mb-1" style={{ color: "#475569" }}>
            {label}
          </div>
          <div
            className="text-2xl font-bold font-mono-num"
            style={{ color, fontFamily: "var(--font-geist-mono)" }}
          >
            {value}
          </div>
          <div className="text-xs mt-1" style={{ color: "#475569" }}>
            {sub}
          </div>
        </div>
        <span className="text-2xl">{icon}</span>
      </div>
    </div>
  );
}
