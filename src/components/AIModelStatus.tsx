"use client";

import type { AIModelStatus } from "@/app/api/signals/route";

interface AIModelStatusProps {
  status: AIModelStatus;
}

export default function AIModelStatusPanel({ status }: AIModelStatusProps) {
  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleString("es-ES", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatNumber = (n: number) => {
    if (n >= 1000000) return `${(n / 1000000).toFixed(2)}M`;
    if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
    return n.toString();
  };

  const getStatusColor = () => {
    if (status.status === "ready") return "#10b981";
    if (status.status === "training") return "#f59e0b";
    return "#3b82f6";
  };

  const getStatusLabel = () => {
    if (status.status === "ready") return "✅ LISTO";
    if (status.status === "training") return "⚙️ ENTRENANDO";
    return "🔄 ACTUALIZANDO";
  };

  const accuracyColor = (acc: number) => {
    if (acc >= 70) return "#10b981";
    if (acc >= 60) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div className="trading-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold" style={{ color: "#e2e8f0" }}>
          🤖 Estado del Modelo IA
        </h2>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-bold"
          style={{
            background: `${getStatusColor()}22`,
            color: getStatusColor(),
            border: `1px solid ${getStatusColor()}44`,
          }}
        >
          {getStatusLabel()}
        </span>
      </div>

      {/* Model Info */}
      <div
        className="rounded-xl p-3 mb-4"
        style={{
          background: "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(139,92,246,0.08))",
          border: "1px solid rgba(59,130,246,0.2)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{
              background: "linear-gradient(135deg, #1e40af, #7c3aed)",
              boxShadow: "0 0 20px rgba(59,130,246,0.3)",
            }}
          >
            🧠
          </div>
          <div>
            <div className="text-sm font-bold" style={{ color: "#e2e8f0" }}>
              {status.modelVersion}
            </div>
            <div className="text-xs" style={{ color: "#94a3b8" }}>
              {formatNumber(status.dataPoints)} puntos de datos procesados
            </div>
            <div className="text-xs" style={{ color: "#475569" }}>
              Último reentrenamiento: {formatDate(status.lastRetrained)}
            </div>
          </div>
        </div>
      </div>

      {/* Accuracy Metrics */}
      <div className="mb-4">
        <div className="text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: "#475569" }}>
          Precisión del Modelo
        </div>
        <div className="space-y-2">
          {[
            { label: "Últimos 7 días", value: status.accuracy7d, period: "7d" },
            { label: "Últimos 30 días", value: status.accuracy30d, period: "30d" },
            { label: "Últimos 90 días", value: status.accuracy90d, period: "90d" },
          ].map((metric) => (
            <div key={metric.period}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs" style={{ color: "#94a3b8" }}>
                  {metric.label}
                </span>
                <span
                  className="text-xs font-bold font-mono-num"
                  style={{ color: accuracyColor(metric.value), fontFamily: "var(--font-geist-mono)" }}
                >
                  {metric.value.toFixed(1)}%
                </span>
              </div>
              <div className="prob-bar">
                <div
                  className="prob-fill"
                  style={{
                    width: `${metric.value}%`,
                    background: `linear-gradient(90deg, ${accuracyColor(metric.value)}88, ${accuracyColor(metric.value)})`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div
          className="rounded-xl p-3 text-center"
          style={{ background: "#0f1629", border: "1px solid #1e2d45" }}
        >
          <div className="text-xs" style={{ color: "#475569" }}>
            Total Señales
          </div>
          <div
            className="text-lg font-bold font-mono-num"
            style={{ color: "#3b82f6", fontFamily: "var(--font-geist-mono)" }}
          >
            {status.totalSignals.toLocaleString()}
          </div>
        </div>
        <div
          className="rounded-xl p-3 text-center"
          style={{ background: "#0f1629", border: "1px solid #1e2d45" }}
        >
          <div className="text-xs" style={{ color: "#475569" }}>
            Win Rate
          </div>
          <div
            className="text-lg font-bold font-mono-num"
            style={{ color: "#10b981", fontFamily: "var(--font-geist-mono)" }}
          >
            {status.winRate.toFixed(1)}%
          </div>
        </div>
        <div
          className="rounded-xl p-3 text-center"
          style={{ background: "#0f1629", border: "1px solid #1e2d45" }}
        >
          <div className="text-xs" style={{ color: "#475569" }}>
            R/R Promedio
          </div>
          <div
            className="text-lg font-bold font-mono-num"
            style={{ color: "#f59e0b", fontFamily: "var(--font-geist-mono)" }}
          >
            1:{status.avgRiskReward}
          </div>
        </div>
      </div>

      {/* Training Schedule */}
      <div
        className="rounded-xl p-3"
        style={{ background: "#0f1629", border: "1px solid #1e2d45" }}
      >
        <div className="text-xs font-semibold mb-2" style={{ color: "#94a3b8" }}>
          📅 Ciclo de Reentrenamiento
        </div>
        <div className="flex items-center gap-2 mb-2">
          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "#1e2d45" }}>
            <div
              className="h-full rounded-full"
              style={{
                width: "75%",
                background: "linear-gradient(90deg, #1e40af, #3b82f6)",
              }}
            />
          </div>
          <span className="text-xs" style={{ color: "#94a3b8" }}>
            75%
          </span>
        </div>
        <div className="flex justify-between text-xs" style={{ color: "#475569" }}>
          <span>Último: {formatDate(status.lastRetrained)}</span>
          <span>Próximo: {formatDate(status.nextRetraining)}</span>
        </div>
      </div>

      {/* Learning Features */}
      <div className="mt-3">
        <div className="text-xs font-semibold mb-2" style={{ color: "#475569" }}>
          Variables de Aprendizaje
        </div>
        <div className="flex flex-wrap gap-1">
          {[
            "Noticias globales",
            "Flujo de ballenas",
            "Indicadores técnicos",
            "Datos macroeconómicos",
            "Correlaciones entre activos",
            "Estacionalidad",
            "Resultados históricos",
          ].map((feature) => (
            <span
              key={feature}
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                background: "rgba(59,130,246,0.1)",
                color: "#60a5fa",
                border: "1px solid rgba(59,130,246,0.2)",
              }}
            >
              {feature}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
