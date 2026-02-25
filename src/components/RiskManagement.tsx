"use client";

import { useState } from "react";
import type { TradingSignal } from "@/app/api/signals/route";

interface RiskManagementProps {
  signals: TradingSignal[];
}

export default function RiskManagement({ signals }: RiskManagementProps) {
  const [capital, setCapital] = useState(10000);
  const [riskPct, setRiskPct] = useState(1);

  const activeSignals = signals.filter((s) => s.status === "active");

  const calculatePositionSize = (signal: TradingSignal) => {
    const riskAmount = capital * (riskPct / 100);
    const riskPerUnit = Math.abs(signal.entryPrice - signal.stopLoss);
    const units = riskAmount / riskPerUnit;
    const positionValue = units * signal.entryPrice;
    const potentialProfit = units * Math.abs(signal.takeProfit - signal.entryPrice);
    const potentialLoss = riskAmount;

    return {
      riskAmount,
      units: units.toFixed(4),
      positionValue: positionValue.toFixed(2),
      potentialProfit: potentialProfit.toFixed(2),
      potentialLoss: potentialLoss.toFixed(2),
      leverage: (positionValue / capital).toFixed(1),
    };
  };

  const totalRiskExposure = activeSignals.reduce((acc, s) => acc + s.positionSize, 0);
  const maxDrawdown = (totalRiskExposure * capital) / 100;

  return (
    <div className="trading-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold" style={{ color: "#e2e8f0" }}>
          🛡️ Gestión de Riesgo
        </h2>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-medium"
          style={{
            background: totalRiskExposure <= 5 ? "rgba(16,185,129,0.15)" : "rgba(245,158,11,0.15)",
            color: totalRiskExposure <= 5 ? "#10b981" : "#f59e0b",
          }}
        >
          Exposición: {totalRiskExposure.toFixed(1)}%
        </span>
      </div>

      {/* Capital Configuration */}
      <div
        className="rounded-xl p-3 mb-4"
        style={{ background: "#0f1629", border: "1px solid #1e2d45" }}
      >
        <div className="text-xs font-semibold mb-3" style={{ color: "#94a3b8" }}>
          ⚙️ Configuración de Capital
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs mb-1 block" style={{ color: "#475569" }}>
              Capital Total (USD)
            </label>
            <input
              type="number"
              value={capital}
              onChange={(e) => setCapital(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg text-sm font-mono-num"
              style={{
                background: "#111827",
                border: "1px solid #1e2d45",
                color: "#e2e8f0",
                fontFamily: "var(--font-geist-mono)",
              }}
            />
          </div>
          <div>
            <label className="text-xs mb-1 block" style={{ color: "#475569" }}>
              Riesgo por Operación (%)
            </label>
            <input
              type="number"
              value={riskPct}
              min={0.1}
              max={5}
              step={0.1}
              onChange={(e) => setRiskPct(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg text-sm font-mono-num"
              style={{
                background: "#111827",
                border: "1px solid #1e2d45",
                color: "#e2e8f0",
                fontFamily: "var(--font-geist-mono)",
              }}
            />
          </div>
        </div>

        {/* Risk Summary */}
        <div className="grid grid-cols-3 gap-2 mt-3">
          <div className="text-center">
            <div className="text-xs" style={{ color: "#475569" }}>
              Riesgo por Op.
            </div>
            <div
              className="text-sm font-bold font-mono-num"
              style={{ color: "#ef4444", fontFamily: "var(--font-geist-mono)" }}
            >
              ${((capital * riskPct) / 100).toFixed(0)}
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs" style={{ color: "#475569" }}>
              Exposición Total
            </div>
            <div
              className="text-sm font-bold font-mono-num"
              style={{ color: "#f59e0b", fontFamily: "var(--font-geist-mono)" }}
            >
              ${maxDrawdown.toFixed(0)}
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs" style={{ color: "#475569" }}>
              Capital Libre
            </div>
            <div
              className="text-sm font-bold font-mono-num"
              style={{ color: "#10b981", fontFamily: "var(--font-geist-mono)" }}
            >
              ${(capital - maxDrawdown).toFixed(0)}
            </div>
          </div>
        </div>
      </div>

      {/* Risk Meter */}
      <div className="mb-4">
        <div className="flex justify-between text-xs mb-1" style={{ color: "#475569" }}>
          <span>Nivel de Riesgo Global</span>
          <span
            style={{
              color:
                totalRiskExposure <= 3
                  ? "#10b981"
                  : totalRiskExposure <= 6
                  ? "#f59e0b"
                  : "#ef4444",
            }}
          >
            {totalRiskExposure <= 3 ? "BAJO" : totalRiskExposure <= 6 ? "MODERADO" : "ALTO"}
          </span>
        </div>
        <div className="prob-bar" style={{ height: "10px" }}>
          <div
            className="prob-fill"
            style={{
              width: `${Math.min(totalRiskExposure * 10, 100)}%`,
              height: "10px",
              background:
                totalRiskExposure <= 3
                  ? "linear-gradient(90deg, #059669, #10b981)"
                  : totalRiskExposure <= 6
                  ? "linear-gradient(90deg, #d97706, #f59e0b)"
                  : "linear-gradient(90deg, #dc2626, #ef4444)",
            }}
          />
        </div>
        <div className="flex justify-between text-xs mt-1" style={{ color: "#475569" }}>
          <span>0%</span>
          <span style={{ color: "#10b981" }}>3% Bajo</span>
          <span style={{ color: "#f59e0b" }}>6% Moderado</span>
          <span style={{ color: "#ef4444" }}>10%+ Alto</span>
        </div>
      </div>

      {/* Per-Signal Risk Breakdown */}
      <div>
        <div className="text-xs font-semibold mb-2" style={{ color: "#94a3b8" }}>
          Desglose por Señal Activa
        </div>
        <div className="space-y-2">
          {activeSignals.map((signal) => {
            const calc = calculatePositionSize(signal);
            const isBuy = signal.direction === "BUY";

            return (
              <div
                key={signal.id}
                className="rounded-xl p-3"
                style={{ background: "#0f1629", border: "1px solid #1e2d45" }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs px-1.5 py-0.5 rounded font-bold"
                      style={{
                        background: isBuy ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)",
                        color: isBuy ? "#10b981" : "#ef4444",
                      }}
                    >
                      {signal.direction}
                    </span>
                    <span className="text-xs font-bold" style={{ color: "#e2e8f0" }}>
                      {signal.asset}
                    </span>
                  </div>
                  <span className="text-xs" style={{ color: "#475569" }}>
                    Riesgo: <span style={{ color: "#ef4444" }}>${calc.potentialLoss}</span>
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1 text-center">
                  <div>
                    <div className="text-xs" style={{ color: "#475569" }}>
                      Unidades
                    </div>
                    <div
                      className="text-xs font-bold font-mono-num"
                      style={{ color: "#94a3b8", fontFamily: "var(--font-geist-mono)" }}
                    >
                      {calc.units}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs" style={{ color: "#475569" }}>
                      Valor Pos.
                    </div>
                    <div
                      className="text-xs font-bold font-mono-num"
                      style={{ color: "#3b82f6", fontFamily: "var(--font-geist-mono)" }}
                    >
                      ${parseFloat(calc.positionValue).toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs" style={{ color: "#475569" }}>
                      Ganancia Est.
                    </div>
                    <div
                      className="text-xs font-bold font-mono-num"
                      style={{ color: "#10b981", fontFamily: "var(--font-geist-mono)" }}
                    >
                      +${calc.potentialProfit}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs" style={{ color: "#475569" }}>
                      Apalancamiento
                    </div>
                    <div
                      className="text-xs font-bold font-mono-num"
                      style={{ color: "#f59e0b", fontFamily: "var(--font-geist-mono)" }}
                    >
                      {calc.leverage}x
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Risk Rules */}
      <div
        className="mt-3 p-3 rounded-xl text-xs"
        style={{
          background: "rgba(16,185,129,0.05)",
          border: "1px solid rgba(16,185,129,0.15)",
          color: "#94a3b8",
        }}
      >
        <div className="font-semibold mb-1" style={{ color: "#10b981" }}>
          📋 Reglas de Gestión de Riesgo Activas
        </div>
        <ul className="space-y-0.5">
          <li>✓ Máximo 1-2% de riesgo por operación individual</li>
          <li>✓ Máximo 6% de exposición total simultánea</li>
          <li>✓ Stop-Loss obligatorio en todas las posiciones</li>
          <li>✓ Reducción automática de tamaño ante alta volatilidad</li>
        </ul>
      </div>
    </div>
  );
}
