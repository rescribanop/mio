import { NextResponse } from "next/server";

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  timestamp: string;
  sentiment: "positive" | "negative" | "neutral";
  sentimentScore: number; // -1 to 1
  impact: "high" | "medium" | "low";
  affectedAssets: string[];
  category: string;
  summary: string;
  url: string;
}

export interface EconomicEvent {
  id: string;
  name: string;
  country: string;
  flag: string;
  time: string;
  impact: "high" | "medium" | "low";
  forecast: string;
  previous: string;
  actual: string | null;
  affectedAssets: string[];
}

const newsPool: Omit<NewsItem, "id" | "timestamp">[] = [
  {
    title: "Tensiones geopolíticas en Oriente Medio elevan precio del petróleo",
    source: "Reuters",
    sentiment: "negative",
    sentimentScore: -0.72,
    impact: "high",
    affectedAssets: ["WTI/USD", "XAU/USD"],
    category: "Geopolítica",
    summary: "Escalada de conflictos en la región impulsa demanda de activos refugio y presiona al alza el crudo.",
    url: "#",
  },
  {
    title: "Fed mantiene tasas de interés sin cambios; señala posibles recortes en Q3",
    source: "Bloomberg",
    sentiment: "positive",
    sentimentScore: 0.65,
    impact: "high",
    affectedAssets: ["EUR/USD", "GBP/USD", "XAU/USD", "USD/JPY"],
    category: "Política Monetaria",
    summary: "La Reserva Federal mantiene el rango objetivo de 5.25-5.50%, pero el comunicado sugiere flexibilización futura.",
    url: "#",
  },
  {
    title: "Sequía severa en Argentina amenaza cosecha de trigo 2024",
    source: "Financial Times",
    sentiment: "negative",
    sentimentScore: -0.58,
    impact: "high",
    affectedAssets: ["ZW/USD"],
    category: "Commodities Agrícolas",
    summary: "Las condiciones climáticas adversas podrían reducir la producción en un 30%, afectando la oferta global.",
    url: "#",
  },
  {
    title: "China aumenta reservas de oro por decimoséptimo mes consecutivo",
    source: "CNBC",
    sentiment: "positive",
    sentimentScore: 0.81,
    impact: "high",
    affectedAssets: ["XAU/USD", "XAG/USD"],
    category: "Metales Preciosos",
    summary: "El Banco Popular de China añadió 8 toneladas métricas a sus reservas, señal de diversificación de reservas.",
    url: "#",
  },
  {
    title: "Datos de empleo de EE.UU. superan expectativas: NFP +256K",
    source: "MarketWatch",
    sentiment: "positive",
    sentimentScore: 0.74,
    impact: "high",
    affectedAssets: ["EUR/USD", "GBP/USD", "USD/JPY", "XAU/USD"],
    category: "Macroeconomía",
    summary: "La creación de empleo no agrícola supera el pronóstico de 200K, fortaleciendo al dólar estadounidense.",
    url: "#",
  },
  {
    title: "OPEP+ confirma recorte de producción de 1.5M barriles/día",
    source: "Reuters",
    sentiment: "positive",
    sentimentScore: 0.69,
    impact: "high",
    affectedAssets: ["WTI/USD"],
    category: "Energía",
    summary: "La alianza petrolera extiende los recortes voluntarios hasta finales de año para sostener los precios.",
    url: "#",
  },
  {
    title: "Inflación en la Eurozona cae al 2.3%, acercándose al objetivo del BCE",
    source: "Bloomberg",
    sentiment: "positive",
    sentimentScore: 0.55,
    impact: "medium",
    affectedAssets: ["EUR/USD", "EUR/GBP"],
    category: "Macroeconomía",
    summary: "El IPC armonizado muestra desaceleración, abriendo la puerta a recortes de tasas del BCE en junio.",
    url: "#",
  },
  {
    title: "Huelga minera en Chile paraliza producción de cobre",
    source: "Financial Times",
    sentiment: "negative",
    sentimentScore: -0.63,
    impact: "medium",
    affectedAssets: ["XCU/USD"],
    category: "Commodities Industriales",
    summary: "Trabajadores de la mina Escondida inician huelga indefinida, afectando el 5% de la producción mundial.",
    url: "#",
  },
  {
    title: "Banco de Japón considera abandonar política de tasas negativas",
    source: "Nikkei",
    sentiment: "positive",
    sentimentScore: 0.48,
    impact: "medium",
    affectedAssets: ["USD/JPY", "EUR/JPY"],
    category: "Política Monetaria",
    summary: "Fuentes del BoJ sugieren que el banco central podría normalizar su política monetaria en la próxima reunión.",
    url: "#",
  },
  {
    title: "Inventarios de petróleo en EE.UU. caen más de lo esperado",
    source: "EIA Report",
    sentiment: "positive",
    sentimentScore: 0.52,
    impact: "medium",
    affectedAssets: ["WTI/USD"],
    category: "Energía",
    summary: "Los inventarios semanales de crudo disminuyeron 4.2M de barriles, señal de demanda robusta.",
    url: "#",
  },
];

const economicEvents: EconomicEvent[] = [
  {
    id: "ev1",
    name: "Decisión de Tasas Fed (FOMC)",
    country: "EE.UU.",
    flag: "🇺🇸",
    time: "19:00 UTC",
    impact: "high",
    forecast: "5.25-5.50%",
    previous: "5.25-5.50%",
    actual: null,
    affectedAssets: ["EUR/USD", "GBP/USD", "XAU/USD", "USD/JPY"],
  },
  {
    id: "ev2",
    name: "IPC (Inflación) EE.UU. m/m",
    country: "EE.UU.",
    flag: "🇺🇸",
    time: "13:30 UTC",
    impact: "high",
    forecast: "0.3%",
    previous: "0.4%",
    actual: "0.2%",
    affectedAssets: ["EUR/USD", "XAU/USD"],
  },
  {
    id: "ev3",
    name: "PMI Manufacturero Eurozona",
    country: "Eurozona",
    flag: "🇪🇺",
    time: "09:00 UTC",
    impact: "medium",
    forecast: "46.8",
    previous: "45.8",
    actual: "47.1",
    affectedAssets: ["EUR/USD"],
  },
  {
    id: "ev4",
    name: "Reservas de Petróleo EIA",
    country: "EE.UU.",
    flag: "🇺🇸",
    time: "15:30 UTC",
    impact: "medium",
    forecast: "-1.2M",
    previous: "-2.1M",
    actual: null,
    affectedAssets: ["WTI/USD"],
  },
  {
    id: "ev5",
    name: "PIB Reino Unido t/t",
    country: "Reino Unido",
    flag: "🇬🇧",
    time: "07:00 UTC",
    impact: "high",
    forecast: "0.2%",
    previous: "-0.1%",
    actual: null,
    affectedAssets: ["GBP/USD"],
  },
];

export async function GET() {
  try {
    // Return a random subset of news with timestamps
    const shuffled = [...newsPool].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 6);

    const news: NewsItem[] = selected.map((item, index) => ({
      ...item,
      id: `news-${Date.now()}-${index}`,
      timestamp: new Date(Date.now() - index * 1000 * 60 * randomBetween(5, 120)).toISOString(),
    }));

    return NextResponse.json({
      news,
      economicEvents,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ error: "Error fetching news data" }, { status: 500 });
  }
}

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}
