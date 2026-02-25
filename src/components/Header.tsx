"use client";

import { useState, useEffect } from "react";

interface HeaderProps {
  lastUpdate: string;
  isConnected: boolean;
}

export default function Header({ lastUpdate, isConnected }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: "UTC",
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
  };

  return (
    <header
      style={{
        background: "linear-gradient(135deg, #0a0e1a 0%, #0f1629 50%, #0a0e1a 100%)",
        borderBottom: "1px solid #1e2d45",
      }}
      className="sticky top-0 z-50 px-4 py-3"
    >
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between gap-4">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-bold"
            style={{
              background: "linear-gradient(135deg, #1e40af, #3b82f6)",
              boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)",
            }}
          >
            ⚡
          </div>
          <div>
            <h1 className="text-lg font-bold text-white leading-none">
              AlgoTrade <span style={{ color: "#3b82f6" }}>AI</span>
            </h1>
            <p className="text-xs" style={{ color: "#475569" }}>
              Sistema de Trading Algorítmico
            </p>
          </div>
        </div>

        {/* Center: Market Status */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full pulse-dot ${isConnected ? "bg-green-400" : "bg-red-400"}`}
            />
            <span className="text-xs font-medium" style={{ color: isConnected ? "#10b981" : "#ef4444" }}>
              {isConnected ? "MERCADOS EN VIVO" : "RECONECTANDO..."}
            </span>
          </div>

          <div
            className="h-4 w-px"
            style={{ background: "#1e2d45" }}
          />

          <div className="flex items-center gap-4 text-xs" style={{ color: "#94a3b8" }}>
            <div className="flex items-center gap-1">
              <span>🇺🇸</span>
              <span>NYSE</span>
              <span style={{ color: "#10b981" }}>ABIERTO</span>
            </div>
            <div className="flex items-center gap-1">
              <span>🇬🇧</span>
              <span>LSE</span>
              <span style={{ color: "#10b981" }}>ABIERTO</span>
            </div>
            <div className="flex items-center gap-1">
              <span>🇯🇵</span>
              <span>TSE</span>
              <span style={{ color: "#ef4444" }}>CERRADO</span>
            </div>
          </div>
        </div>

        {/* Right: Time & Controls */}
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <div
              className="font-mono-num text-lg font-bold"
              style={{ color: "#e2e8f0", fontFamily: "var(--font-geist-mono)" }}
            >
              {formatTime(currentTime)} UTC
            </div>
            <div className="text-xs capitalize" style={{ color: "#475569" }}>
              {formatDate(currentTime)}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Notification Bell */}
            <button
              className="relative w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
              style={{ background: "#111827", border: "1px solid #1e2d45" }}
            >
              <span className="text-base">🔔</span>
              <span
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs flex items-center justify-center font-bold"
                style={{ background: "#ef4444", color: "white" }}
              >
                3
              </span>
            </button>

            {/* Settings */}
            <button
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
              style={{ background: "#111827", border: "1px solid #1e2d45" }}
            >
              <span className="text-base">⚙️</span>
            </button>

            {/* User Avatar */}
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold"
              style={{
                background: "linear-gradient(135deg, #1e40af, #7c3aed)",
                color: "white",
              }}
            >
              TR
            </div>
          </div>
        </div>
      </div>

      {/* Last update bar */}
      {lastUpdate && (
        <div
          className="max-w-screen-2xl mx-auto mt-2 text-xs"
          style={{ color: "#475569" }}
        >
          Última actualización: {new Date(lastUpdate).toLocaleTimeString("es-ES")} UTC
        </div>
      )}
    </header>
  );
}
