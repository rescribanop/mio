import { NextResponse } from "next/server";

export interface TradingSignal {
  id: string;
  asset: string;
  assetName: string;
  direction: "BUY" | "SELL" | "HOLD";
  entryPrice: number;
  stopLoss: number;
  takeProfit: number;
  probability: number;
  confidence: "high" | "medium" | "low";
  riskReward: number;
  positionSize: number; // % of capital
  reasoning: string;
  triggers: string[];
  historicalSimilarEvents: number;
  expectedDuration: string;
  timestamp: string;
  status: "active" | "closed_win" | "closed_loss" | "pending";
  technicalIndicators: {
    rsi: number;
    macd: number;
    macdSignal: number;
    bollingerUpper: number;
    bollingerMiddle: number;
    bollingerLower: number;
    ema20: number;
    ema50: number;
    ema200: number;
    volume: number;
    volumeAvg: number;
  };
}

export interface WhaleAlert {
  id: string;
  asset: string;
  assetName: string;
  type: "accumulation" | "distribution";
  volume: number;
  volumeMultiplier: number; // x times average
  estimatedCapital: string;
  timeframe: string;
  confidence: number;
  implication: string;
  timestamp: string;
}

export interface AIModelStatus {
  accuracy7d: number;
  accuracy30d: number;
  accuracy90d: number;
  totalSignals: number;
  winRate: number;
  avgRiskReward: number;
  lastRetrained: string;
  nextRetraining: string;
  modelVersion: string;
  dataPoints: number;
  status: "training" | "ready" | "updating";
}

const signalPool: Omit<TradingSignal, "id" | "timestamp">[] = [
  {
    asset: "XAU/USD",
    assetName: "Oro",
    direction: "BUY",
    entryPrice: 2341.5,
    stopLoss: 2318.0,
    takeProfit: 2395.0,
    probability: 78,
    confidence: "high",
    riskReward: 2.3,
    positionSize: 2.0,
    reasoning: "Señal de COMPRA para ORO detectada. Probabilidad de éxito: 78% (Basado en 18 eventos similares de tensiones geopolíticas + acumulación por ballenas en las últimas 4 horas). RSI en zona neutral con momentum alcista. MACD cruzando al alza.",
    triggers: ["Tensiones geopolíticas Oriente Medio", "Acumulación ballenas +$2.1B", "China aumenta reservas", "RSI 52 - momentum alcista"],
    historicalSimilarEvents: 18,
    expectedDuration: "2-5 días",
    status: "active",
    technicalIndicators: {
      rsi: 52.4,
      macd: 8.2,
      macdSignal: 5.1,
      bollingerUpper: 2378.5,
      bollingerMiddle: 2341.5,
      bollingerLower: 2304.5,
      ema20: 2335.2,
      ema50: 2318.7,
      ema200: 2245.3,
      volume: 182450,
      volumeAvg: 145000,
    },
  },
  {
    asset: "WTI/USD",
    assetName: "Petróleo WTI",
    direction: "BUY",
    entryPrice: 78.32,
    stopLoss: 76.50,
    takeProfit: 82.80,
    probability: 71,
    confidence: "high",
    riskReward: 2.5,
    positionSize: 1.5,
    reasoning: "Señal de COMPRA para PETRÓLEO WTI. Probabilidad: 71% (Basado en 12 eventos similares de recortes OPEP+ + tensiones geopolíticas). Inventarios EIA por debajo de lo esperado. Soporte técnico en $76.50.",
    triggers: ["Recorte OPEP+ 1.5M barriles/día", "Inventarios EIA -4.2M barriles", "Tensiones Oriente Medio", "Soporte técnico $76.50"],
    historicalSimilarEvents: 12,
    expectedDuration: "3-7 días",
    status: "active",
    technicalIndicators: {
      rsi: 58.7,
      macd: 1.24,
      macdSignal: 0.87,
      bollingerUpper: 81.45,
      bollingerMiddle: 78.32,
      bollingerLower: 75.19,
      ema20: 77.85,
      ema50: 76.20,
      ema200: 74.50,
      volume: 312800,
      volumeAvg: 280000,
    },
  },
  {
    asset: "EUR/USD",
    assetName: "Euro / Dólar",
    direction: "SELL",
    entryPrice: 1.0842,
    stopLoss: 1.0895,
    takeProfit: 1.0745,
    probability: 65,
    confidence: "medium",
    riskReward: 1.8,
    positionSize: 1.0,
    reasoning: "Señal de VENTA para EUR/USD. Probabilidad: 65% (Basado en 22 eventos similares post-NFP positivo). Datos de empleo EE.UU. superan expectativas, fortaleciendo al dólar. RSI en sobrecompra del euro.",
    triggers: ["NFP EE.UU. +256K (supera 200K esperado)", "Dólar fortalecido", "RSI EUR sobrecomprado 68", "Resistencia técnica 1.0895"],
    historicalSimilarEvents: 22,
    expectedDuration: "1-3 días",
    status: "active",
    technicalIndicators: {
      rsi: 68.2,
      macd: -0.0012,
      macdSignal: 0.0008,
      bollingerUpper: 1.0912,
      bollingerMiddle: 1.0842,
      bollingerLower: 1.0772,
      ema20: 1.0858,
      ema50: 1.0821,
      ema200: 1.0756,
      volume: 2145000,
      volumeAvg: 1900000,
    },
  },
  {
    asset: "ZW/USD",
    assetName: "Trigo",
    direction: "BUY",
    entryPrice: 548.75,
    stopLoss: 535.0,
    takeProfit: 582.0,
    probability: 69,
    confidence: "medium",
    riskReward: 2.4,
    positionSize: 1.0,
    reasoning: "Señal de COMPRA para TRIGO. Probabilidad: 69% (Basado en 9 eventos similares de sequía + reducción de oferta). Sequía en Argentina amenaza cosecha. Demanda global sostenida.",
    triggers: ["Sequía severa Argentina -30% cosecha", "Demanda global sostenida", "Soporte técnico $535", "Estacionalidad favorable"],
    historicalSimilarEvents: 9,
    expectedDuration: "5-14 días",
    status: "active",
    technicalIndicators: {
      rsi: 45.8,
      macd: 3.2,
      macdSignal: 1.8,
      bollingerUpper: 572.5,
      bollingerMiddle: 548.75,
      bollingerLower: 525.0,
      ema20: 545.2,
      ema50: 538.7,
      ema200: 521.3,
      volume: 45230,
      volumeAvg: 38000,
    },
  },
];

const whaleAlerts: WhaleAlert[] = [
  {
    id: "whale-1",
    asset: "XAU/USD",
    assetName: "Oro",
    type: "accumulation",
    volume: 45200,
    volumeMultiplier: 4.2,
    estimatedCapital: "$2.1B USD",
    timeframe: "Últimas 4 horas",
    confidence: 87,
    implication: "Grandes instituciones acumulando posiciones largas. Posible movimiento alcista en 6-24h.",
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    id: "whale-2",
    asset: "WTI/USD",
    assetName: "Petróleo WTI",
    type: "accumulation",
    volume: 125000,
    volumeMultiplier: 3.8,
    estimatedCapital: "$980M USD",
    timeframe: "Últimas 2 horas",
    confidence: 82,
    implication: "Fondos de cobertura aumentando exposición al crudo. Correlación con noticias OPEP+.",
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
  {
    id: "whale-3",
    asset: "EUR/USD",
    assetName: "Euro / Dólar",
    type: "distribution",
    volume: 890000,
    volumeMultiplier: 2.9,
    estimatedCapital: "$1.5B USD",
    timeframe: "Últimas 6 horas",
    confidence: 74,
    implication: "Bancos centrales y fondos soberanos reduciendo exposición al euro. Presión bajista.",
    timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
  },
];

const aiModelStatus: AIModelStatus = {
  accuracy7d: 74.2,
  accuracy30d: 71.8,
  accuracy90d: 68.5,
  totalSignals: 1247,
  winRate: 71.8,
  avgRiskReward: 2.1,
  lastRetrained: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
  nextRetraining: new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString(),
  modelVersion: "XGBoost v3.2.1",
  dataPoints: 2847392,
  status: "ready",
};

export async function GET() {
  try {
    const signals: TradingSignal[] = signalPool.map((signal, index) => ({
      ...signal,
      id: `signal-${Date.now()}-${index}`,
      timestamp: new Date(Date.now() - index * 1000 * 60 * 15).toISOString(),
    }));

    return NextResponse.json({
      signals,
      whaleAlerts,
      aiModelStatus,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ error: "Error fetching signals" }, { status: 500 });
  }
}
