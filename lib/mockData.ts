export type Candle = {
  time: number; // unix timestamp in seconds
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

const SYMBOLS: Record<
  string,
  { basePrice: number; volatility: number; name: string }
> = {
  BTCUSD: { basePrice: 97500, volatility: 0.012, name: "Bitcoin" },
  ETHUSD: { basePrice: 3420, volatility: 0.015, name: "Ethereum" },
  SOLUSD: { basePrice: 198, volatility: 0.022, name: "Solana" },
  XRPUSD: { basePrice: 2.15, volatility: 0.018, name: "XRP" },
  BNBUSD: { basePrice: 712, volatility: 0.014, name: "BNB" },
};

export const AVAILABLE_SYMBOLS = Object.keys(SYMBOLS);

export const TIMEFRAMES = [
  { label: "1m", value: "1m", seconds: 60 },
  { label: "5m", value: "5m", seconds: 300 },
  { label: "15m", value: "15m", seconds: 900 },
  { label: "1H", value: "1H", seconds: 3600 },
  { label: "4H", value: "4H", seconds: 14400 },
  { label: "1D", value: "1D", seconds: 86400 },
] as const;

export type Timeframe = (typeof TIMEFRAMES)[number]["value"];

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

/**
 * Generate realistic-looking OHLCV candles.
 * Uses a simple random-walk with mean reversion for plausible price action.
 */
export function generateCandles(
  symbol: string,
  timeframe: Timeframe,
  count = 300
): Candle[] {
  const config = SYMBOLS[symbol] ?? SYMBOLS.BTCUSD;
  const tf = TIMEFRAMES.find((t) => t.value === timeframe) ?? TIMEFRAMES[5];
  const now = Math.floor(Date.now() / 1000);
  const start = now - count * tf.seconds;

  const candles: Candle[] = [];
  let price = config.basePrice;

  for (let i = 0; i < count; i++) {
    const time = start + i * tf.seconds;
    const seed = time + symbol.charCodeAt(0);

    // Random walk with mild mean reversion
    const changePct =
      (seededRandom(seed) - 0.48) * config.volatility * 2 +
      (config.basePrice - price) * 0.0008;

    const open = price;
    const close = open * (1 + changePct);
    const wickRange = Math.abs(close - open) * (0.4 + seededRandom(seed + 1) * 1.8);
    const high = Math.max(open, close) + wickRange * seededRandom(seed + 2);
    const low = Math.min(open, close) - wickRange * seededRandom(seed + 3);

    const volume =
      (800 + seededRandom(seed + 4) * 4200) *
      (1 + Math.abs(changePct) * 18) *
      (config.basePrice / 1000);

    candles.push({
      time,
      open: +open.toFixed(symbol.includes("XRP") ? 4 : 2),
      high: +high.toFixed(symbol.includes("XRP") ? 4 : 2),
      low: +low.toFixed(symbol.includes("XRP") ? 4 : 2),
      close: +close.toFixed(symbol.includes("XRP") ? 4 : 2),
      volume: Math.round(volume),
    });

    price = close;
  }

  return candles;
}

export function getSymbolName(symbol: string): string {
  return SYMBOLS[symbol]?.name ?? symbol;
}
