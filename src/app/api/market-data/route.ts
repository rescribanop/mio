import { NextResponse } from "next/server";

export interface MarketAsset {
  symbol: string;
  name: string;
  type: "forex" | "commodity";
  price: number;
  change: number;
  changePct: number;
  volume: number;
  high24h: number;
  low24h: number;
  bid: number;
  ask: number;
  spread: number;
  lastUpdate: string;
}

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function generateAssets(): MarketAsset[] {
  const now = new Date().toISOString();

  const assets: Omit<MarketAsset, "change" | "changePct" | "bid" | "ask" | "spread" | "lastUpdate">[] = [
    { symbol: "XAU/USD", name: "Oro", type: "commodity", price: 2341.5, volume: 182450, high24h: 2358.2, low24h: 2318.7 },
    { symbol: "XAG/USD", name: "Plata", type: "commodity", price: 29.84, volume: 94320, high24h: 30.45, low24h: 29.12 },
    { symbol: "WTI/USD", name: "Petróleo WTI", type: "commodity", price: 78.32, volume: 312800, high24h: 79.85, low24h: 77.10 },
    { symbol: "XCU/USD", name: "Cobre", type: "commodity", price: 4.52, volume: 67890, high24h: 4.61, low24h: 4.44 },
    { symbol: "ZW/USD", name: "Trigo", type: "commodity", price: 548.75, volume: 45230, high24h: 562.0, low24h: 541.5 },
    { symbol: "EUR/USD", name: "Euro / Dólar", type: "forex", price: 1.0842, volume: 2145000, high24h: 1.0891, low24h: 1.0798 },
    { symbol: "GBP/USD", name: "Libra / Dólar", type: "forex", price: 1.2634, volume: 1234000, high24h: 1.2698, low24h: 1.2581 },
    { symbol: "USD/JPY", name: "Dólar / Yen", type: "forex", price: 149.82, volume: 1876000, high24h: 150.45, low24h: 149.12 },
    { symbol: "USD/CHF", name: "Dólar / Franco", type: "forex", price: 0.8923, volume: 678000, high24h: 0.8967, low24h: 0.8891 },
    { symbol: "AUD/USD", name: "Dólar Aus / Dólar", type: "forex", price: 0.6512, volume: 892000, high24h: 0.6578, low24h: 0.6478 },
  ];

  return assets.map((asset) => {
    const volatility = asset.type === "forex" ? 0.0005 : 0.002;
    const change = randomBetween(-volatility * asset.price * 10, volatility * asset.price * 10);
    const price = asset.price + change;
    const spreadPct = asset.type === "forex" ? 0.0001 : 0.001;
    const spread = price * spreadPct;

    return {
      ...asset,
      price: parseFloat(price.toFixed(asset.type === "forex" && asset.price < 10 ? 4 : 2)),
      change: parseFloat(change.toFixed(asset.type === "forex" && asset.price < 10 ? 4 : 2)),
      changePct: parseFloat(((change / asset.price) * 100).toFixed(2)),
      bid: parseFloat((price - spread / 2).toFixed(4)),
      ask: parseFloat((price + spread / 2).toFixed(4)),
      spread: parseFloat(spread.toFixed(5)),
      lastUpdate: now,
    };
  });
}

export async function GET() {
  try {
    const assets = generateAssets();
    return NextResponse.json({ assets, timestamp: new Date().toISOString() });
  } catch {
    return NextResponse.json({ error: "Error fetching market data" }, { status: 500 });
  }
}
