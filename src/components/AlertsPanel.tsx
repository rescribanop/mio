"use client";

import { useState } from "react";
import { formatRelativeTime } from "@/lib/utils";

interface Alert {
  id: string;
  type: "signal" | "whale" | "news" | "risk" | "exit";
  title: string;
  message: string;
  asset?: string;
  timestamp: string;
  priority: "critical" | "high" | "medium" | "low";
  read: boolean;
  channel: "telegram" | "web" | "whatsapp";
}

// Static timestamps relative to a fixed reference point
const BASE_TIME = new Date("2026-02-25T18:00:00.000Z").getTime();

const mockAlerts: Alert[] = [
  {
    id: "a1",
    type: "signal",
    title: "🎯 Nueva Señal: COMPRA ORO",
    message: "Señal de COMPRA para XAU/USD. Entrada: $2,341.50 | SL: $2,318 | TP: $2,395 | Prob: 78%",
    asset: "XAU/USD",
    timestamp: new Date(BASE_TIME - 1000 * 60 * 5).toISOString(),
    priority: "critical",
    read: false,
    channel: "web",
  },
  {
    id: "a2",
    type: "whale",
    title: "🐋 Ballena Detectada: EUR/USD",
    message: "Distribución masiva detectada en EUR/USD. Volumen ×2.9 del promedio. Capital estimado: $1.5B",
    asset: "EUR/USD",
    timestamp: new Date(BASE_TIME - 1000 * 60 * 18).toISOString(),
    priority: "high",
    read: false,
    channel: "telegram",
  },
  {
    id: "a3",
    type: "exit",
    title: "⚠️ Señal de Salida: WTI/USD",
    message: "RSI alcanzando sobrecompra (72). Considere cerrar posición larga en Petróleo WTI.",
    asset: "WTI/USD",
    timestamp: new Date(BASE_TIME - 1000 * 60 * 32).toISOString(),
    priority: "high",
    read: false,
    channel: "web",
  },
  {
    id: "a4",
    type: "news",
    title: "📰 Noticia de Alto Impacto",
    message: "Fed mantiene tasas. Impacto esperado en EUR/USD, GBP/USD y XAU/USD en próximas 2 horas.",
    timestamp: new Date(BASE_TIME - 1000 * 60 * 45).toISOString(),
    priority: "high",
    read: true,
    channel: "telegram",
  },
  {
    id: "a5",
    type: "risk",
    title: "🛡️ Alerta de Riesgo",
    message: "Exposición total alcanzando 5.5% del capital. Recomendamos no abrir nuevas posiciones.",
    timestamp: new Date(BASE_TIME - 1000 * 60 * 60).toISOString(),
    priority: "medium",
    read: true,
    channel: "web",
  },
  {
    id: "a6",
    type: "signal",
    title: "✅ Señal Cerrada con Éxito",
    message: "Posición COMPRA en ZW/USD cerrada en TP. Ganancia: +$245 (+2.45%). Prob. histórica confirmada.",
    asset: "ZW/USD",
    timestamp: new Date(BASE_TIME - 1000 * 60 * 90).toISOString(),
    priority: "low",
    read: true,
    channel: "whatsapp",
  },
];

interface AlertsPanelProps {
  now: number;
}

export default function AlertsPanel({ now }: AlertsPanelProps) {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const unreadCount = alerts.filter((a) => !a.read).length;

  const markAllRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
  };

  const markRead = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, read: true } : a)));
  };

  const getPriorityColor = (priority: Alert["priority"]) => {
    if (priority === "critical") return "#ef4444";
    if (priority === "high") return "#f59e0b";
    if (priority === "medium") return "#3b82f6";
    return "#475569";
  };

  const getTypeIcon = (type: Alert["type"]) => {
    if (type === "signal") return "🎯";
    if (type === "whale") return "🐋";
    if (type === "news") return "📰";
    if (type === "risk") return "🛡️";
    if (type === "exit") return "⚠️";
    return "📢";
  };

  const getChannelIcon = (channel: Alert["channel"]) => {
    if (channel === "telegram") return "✈️";
    if (channel === "whatsapp") return "💬";
    return "🌐";
  };

  const filteredAlerts = filter === "unread" ? alerts.filter((a) => !a.read) : alerts;

  return (
    <div className="trading-card p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-bold" style={{ color: "#e2e8f0" }}>
            🔔 Alertas Multi-Canal
          </h2>
          {unreadCount > 0 && (
            <span
              className="text-xs px-2 py-0.5 rounded-full font-bold blink"
              style={{ background: "#ef4444", color: "white" }}
            >
              {unreadCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg overflow-hidden" style={{ border: "1px solid #1e2d45" }}>
            <button
              className="px-2 py-1 text-xs transition-colors"
              style={{
                background: filter === "all" ? "#1e40af" : "transparent",
                color: filter === "all" ? "white" : "#94a3b8",
              }}
              onClick={() => setFilter("all")}
            >
              Todas
            </button>
            <button
              className="px-2 py-1 text-xs transition-colors"
              style={{
                background: filter === "unread" ? "#1e40af" : "transparent",
                color: filter === "unread" ? "white" : "#94a3b8",
              }}
              onClick={() => setFilter("unread")}
            >
              No leídas
            </button>
          </div>
          {unreadCount > 0 && (
            <button
              className="text-xs px-2 py-1 rounded-lg transition-colors"
              style={{
                background: "rgba(59,130,246,0.1)",
                color: "#3b82f6",
                border: "1px solid rgba(59,130,246,0.2)",
              }}
              onClick={markAllRead}
            >
              Marcar leídas
            </button>
          )}
        </div>
      </div>

      {/* Channel Status */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { name: "Web Panel", icon: "🌐", status: "activo", color: "#10b981" },
          { name: "Telegram", icon: "✈️", status: "activo", color: "#10b981" },
          { name: "WhatsApp", icon: "💬", status: "configurar", color: "#f59e0b" },
        ].map((ch) => (
          <div
            key={ch.name}
            className="rounded-lg p-2 text-center"
            style={{ background: "#0f1629", border: "1px solid #1e2d45" }}
          >
            <div className="text-base">{ch.icon}</div>
            <div className="text-xs font-medium" style={{ color: "#94a3b8" }}>
              {ch.name}
            </div>
            <div className="text-xs font-bold" style={{ color: ch.color }}>
              {ch.status}
            </div>
          </div>
        ))}
      </div>

      {/* Alerts List */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-8 text-xs" style={{ color: "#475569" }}>
            No hay alertas {filter === "unread" ? "no leídas" : ""}
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const priorityColor = getPriorityColor(alert.priority);

            return (
              <div
                key={alert.id}
                className="rounded-xl p-3 cursor-pointer transition-all"
                style={{
                  background: alert.read ? "#0f1629" : "rgba(59,130,246,0.05)",
                  border: `1px solid ${alert.read ? "#1e2d45" : "rgba(59,130,246,0.2)"}`,
                  borderLeft: `3px solid ${priorityColor}`,
                  opacity: alert.read ? 0.7 : 1,
                }}
                onClick={() => markRead(alert.id)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <span className="text-base mt-0.5">{getTypeIcon(alert.type)}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold" style={{ color: "#e2e8f0" }}>
                          {alert.title}
                        </span>
                        {!alert.read && (
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: "#3b82f6", display: "inline-block" }}
                          />
                        )}
                      </div>
                      <p className="text-xs mt-0.5 leading-relaxed" style={{ color: "#94a3b8" }}>
                        {alert.message}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs px-1.5 py-0.5 rounded font-bold"
                      style={{
                        background: `${priorityColor}22`,
                        color: priorityColor,
                      }}
                    >
                      {alert.priority.toUpperCase()}
                    </span>
                    {alert.asset && (
                      <span
                        className="text-xs px-1.5 py-0.5 rounded"
                        style={{
                          background: "rgba(6,182,212,0.1)",
                          color: "#06b6d4",
                        }}
                      >
                        {alert.asset}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs" style={{ color: "#475569" }}>
                    <span>{getChannelIcon(alert.channel)}</span>
                    <span>{formatRelativeTime(alert.timestamp, now)}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
