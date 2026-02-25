"use client";

import { useState } from "react";
import type { TradingSignal } from "@/app/api/signals/route";

interface TechnicalIndicatorsProps {
  signals: TradingSignal[];
}

export default function TechnicalIndicators({ signals }: TechnicalIndicatorsProps) {
  const [selectedSignal, setSelectedSignal] = useState(signals[0]);

  const getRSIColor = (rsi: number) => {
    if (rsi >= 70) return "#ef4444"; // Overbought
    if (rsi <= 30) return "#10b981"; // Oversold
    return "#f59e0b"; // Neutral
  };

  const getRSILabel = (rsi: number) => {
    if (rsi >= 70) return "SOBRECOMPRA";
    if (rsi <= 30) return "SOBREVENTA";
    if (rsi >= 55) return "ALCISTA";
    if (rsi <= 45) return "BAJISTA";
    return "NEUTRAL";
  };

  const getMACDSignal = (macd: number, signal: number) => {
    if (macd > signal) return { label: "ALCISTA", color: "#10b981" };
    return { label: "BAJISTA", color: "#ef4444" };
  };

  const getBollingerPosition = (price: number, upper: number, lower: number) => {
    const range = upper - lower;
    return ((price - lower) / range) * 100;
  };

  const getEMASignal = (price: number, ema20: number, ema50: number, ema200: number) => {
    if (price > ema20 && ema20 > ema50 && ema50 > ema200) return { label: "TENDENCIA ALCISTA FUERTE", color: "#10b981" };
    if (price < ema20 && ema20 < ema50 && ema50 < ema200) return { label: "TENDENCIA BAJISTA FUERTE", color: "#ef4444" };
    if (price > ema50) return { label: "SESGO ALCISTA", color: "#f59e0b" };
    return { label: "SESGO BAJISTA", color: "#f97316" };
  };

  if (!selectedSignal) return null;

  const ind = selectedSignal.technicalIndicators;
  const rsiColor = getRSIColor(ind.rsi);
  const macdSignal = getMACDSignal(ind.macd, ind.macdSignal);
  const bollingerPos = getBollingerPosition(
    selectedSignal.entryPrice,
    ind.bollingerUpper,
    ind.bollingerLower
  );
  const emaSignal = getEMASignal(
    selectedSignal.entryPrice,
    ind.ema20,
    ind.ema50,
    ind.ema200
  );
  const volumeRatio = (ind.volume / ind.volumeAvg) * 100;

  return (
    <div className="trading-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold" style={{ color: "#e2e8f0" }}>
          📈 Indicadores Técnicos
        </h2>
        <select
          className="text-xs px-2 py-1 rounded-lg"
          style={{
            background: "#0f1629",
            border: "1px solid #1e2d45",
            color: "#94a3b8",
          }}
          value={selectedSignal.id}
          onChange={(e) => {
            const found = signals.find((s) => s.id === e.target.value);
            if (found) setSelectedSignal(found);
          }}
        >
          {signals.map((s) => (
            <option key={s.id} value={s.id}>
              {s.asset} — {s.assetName}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-3">
        {/* RSI */}
        <div
          className="rounded-xl p-3"
          style={{ background: "#0f1629", border: "1px solid #1e2d45" }}
        >
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="text-xs font-bold" style={{ color: "#e2e8f0" }}>
                RSI (14)
              </span>
              <span className="text-xs ml-2" style={{ color: "#475569" }}>
                Índice de Fuerza Relativa
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="text-lg font-bold font-mono-num"
                style={{ color: rsiColor, fontFamily: "var(--font-geist-mono)" }}
              >
                {ind.rsi.toFixed(1)}
              </span>
              <span
                className="text-xs px-2 py-0.5 rounded font-bold"
                style={{
                  background: `${rsiColor}22`,
                  color: rsiColor,
                  border: `1px solid ${rsiColor}44`,
                }}
              >
                {getRSILabel(ind.rsi)}
              </span>
            </div>
          </div>

          {/* RSI Bar */}
          <div className="relative">
            <div className="prob-bar" style={{ height: "8px" }}>
              <div
                style={{
                  position: "absolute",
                  left: "30%",
                  top: 0,
                  bottom: 0,
                  width: "1px",
                  background: "#10b981",
                  opacity: 0.5,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: "70%",
                  top: 0,
                  bottom: 0,
                  width: "1px",
                  background: "#ef4444",
                  opacity: 0.5,
                }}
              />
              <div
                className="prob-fill"
                style={{
                  width: `${ind.rsi}%`,
                  background: `linear-gradient(90deg, #10b981, ${rsiColor})`,
                  height: "8px",
                }}
              />
            </div>
            <div className="flex justify-between text-xs mt-1" style={{ color: "#475569" }}>
              <span>0</span>
              <span style={{ color: "#10b981" }}>30 (Sobreventa)</span>
              <span style={{ color: "#ef4444" }}>70 (Sobrecompra)</span>
              <span>100</span>
            </div>
          </div>
        </div>

        {/* MACD */}
        <div
          className="rounded-xl p-3"
          style={{ background: "#0f1629", border: "1px solid #1e2d45" }}
        >
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="text-xs font-bold" style={{ color: "#e2e8f0" }}>
                MACD
              </span>
              <span className="text-xs ml-2" style={{ color: "#475569" }}>
                Convergencia/Divergencia
              </span>
            </div>
            <span
              className="text-xs px-2 py-0.5 rounded font-bold"
              style={{
                background: `${macdSignal.color}22`,
                color: macdSignal.color,
                border: `1px solid ${macdSignal.color}44`,
              }}
            >
              {macdSignal.label}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="text-center">
              <div className="text-xs" style={{ color: "#475569" }}>
                MACD
              </div>
              <div
                className="text-sm font-bold font-mono-num"
                style={{
                  color: ind.macd > 0 ? "#10b981" : "#ef4444",
                  fontFamily: "var(--font-geist-mono)",
                }}
              >
                {ind.macd > 0 ? "+" : ""}
                {ind.macd.toFixed(4)}
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs" style={{ color: "#475569" }}>
                Señal
              </div>
              <div
                className="text-sm font-bold font-mono-num"
                style={{ color: "#94a3b8", fontFamily: "var(--font-geist-mono)" }}
              >
                {ind.macdSignal.toFixed(4)}
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs" style={{ color: "#475569" }}>
                Histograma
              </div>
              <div
                className="text-sm font-bold font-mono-num"
                style={{
                  color: ind.macd - ind.macdSignal > 0 ? "#10b981" : "#ef4444",
                  fontFamily: "var(--font-geist-mono)",
                }}
              >
                {(ind.macd - ind.macdSignal) > 0 ? "+" : ""}
                {(ind.macd - ind.macdSignal).toFixed(4)}
              </div>
            </div>
          </div>
        </div>

        {/* Bollinger Bands */}
        <div
          className="rounded-xl p-3"
          style={{ background: "#0f1629", border: "1px solid #1e2d45" }}
        >
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="text-xs font-bold" style={{ color: "#e2e8f0" }}>
                Bandas de Bollinger
              </span>
            </div>
            <span className="text-xs" style={{ color: "#94a3b8" }}>
              Posición: {bollingerPos.toFixed(0)}%
            </span>
          </div>

          {/* Bollinger visualization */}
          <div className="relative h-8 rounded-lg overflow-hidden mb-2" style={{ background: "#111827" }}>
            {/* Upper band zone */}
            <div
              className="absolute top-0 right-0 h-full"
              style={{ width: "20%", background: "rgba(239,68,68,0.1)" }}
            />
            {/* Lower band zone */}
            <div
              className="absolute top-0 left-0 h-full"
              style={{ width: "20%", background: "rgba(16,185,129,0.1)" }}
            />
            {/* Middle line */}
            <div
              className="absolute top-0 bottom-0"
              style={{ left: "50%", width: "1px", background: "#475569" }}
            />
            {/* Price position */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
              style={{
                left: `${Math.max(5, Math.min(95, bollingerPos))}%`,
                background: "#3b82f6",
                boxShadow: "0 0 8px rgba(59,130,246,0.6)",
                transform: "translate(-50%, -50%)",
              }}
            />
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-xs" style={{ color: "#ef4444" }}>
                Superior
              </div>
              <div
                className="text-xs font-mono-num"
                style={{ color: "#94a3b8", fontFamily: "var(--font-geist-mono)" }}
              >
                {ind.bollingerUpper.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-xs" style={{ color: "#94a3b8" }}>
                Media
              </div>
              <div
                className="text-xs font-mono-num"
                style={{ color: "#e2e8f0", fontFamily: "var(--font-geist-mono)" }}
              >
                {ind.bollingerMiddle.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-xs" style={{ color: "#10b981" }}>
                Inferior
              </div>
              <div
                className="text-xs font-mono-num"
                style={{ color: "#94a3b8", fontFamily: "var(--font-geist-mono)" }}
              >
                {ind.bollingerLower.toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {/* EMAs */}
        <div
          className="rounded-xl p-3"
          style={{ background: "#0f1629", border: "1px solid #1e2d45" }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold" style={{ color: "#e2e8f0" }}>
              Medias Móviles (EMA)
            </span>
            <span
              className="text-xs px-2 py-0.5 rounded font-bold"
              style={{
                background: `${emaSignal.color}22`,
                color: emaSignal.color,
                border: `1px solid ${emaSignal.color}44`,
              }}
            >
              {emaSignal.label}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "EMA 20", value: ind.ema20, color: "#3b82f6" },
              { label: "EMA 50", value: ind.ema50, color: "#f59e0b" },
              { label: "EMA 200", value: ind.ema200, color: "#8b5cf6" },
            ].map((ema) => {
              const isAbove = selectedSignal.entryPrice > ema.value;
              return (
                <div
                  key={ema.label}
                  className="rounded-lg p-2 text-center"
                  style={{
                    background: `${ema.color}11`,
                    border: `1px solid ${ema.color}33`,
                  }}
                >
                  <div className="text-xs font-bold" style={{ color: ema.color }}>
                    {ema.label}
                  </div>
                  <div
                    className="text-xs font-mono-num"
                    style={{ color: "#94a3b8", fontFamily: "var(--font-geist-mono)" }}
                  >
                    {ema.value.toFixed(2)}
                  </div>
                  <div className="text-xs" style={{ color: isAbove ? "#10b981" : "#ef4444" }}>
                    {isAbove ? "▲ Por encima" : "▼ Por debajo"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Volume */}
        <div
          className="rounded-xl p-3"
          style={{ background: "#0f1629", border: "1px solid #1e2d45" }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold" style={{ color: "#e2e8f0" }}>
              Volumen
            </span>
            <span
              className="text-xs font-bold"
              style={{ color: volumeRatio > 120 ? "#10b981" : "#94a3b8" }}
            >
              {volumeRatio > 120 ? "⬆️ ALTO" : volumeRatio < 80 ? "⬇️ BAJO" : "➡️ NORMAL"}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <div className="prob-bar" style={{ height: "8px" }}>
                <div
                  className="prob-fill"
                  style={{
                    width: `${Math.min(volumeRatio, 200) / 2}%`,
                    background:
                      volumeRatio > 120
                        ? "linear-gradient(90deg, #059669, #10b981)"
                        : "linear-gradient(90deg, #1e40af, #3b82f6)",
                    height: "8px",
                  }}
                />
              </div>
            </div>
            <span
              className="text-xs font-mono-num font-bold"
              style={{
                color: volumeRatio > 120 ? "#10b981" : "#94a3b8",
                fontFamily: "var(--font-geist-mono)",
              }}
            >
              {volumeRatio.toFixed(0)}% del promedio
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
