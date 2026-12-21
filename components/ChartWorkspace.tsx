"use client";

import { useMemo, useState } from "react";
import { Chart } from "./Chart";
import {
  AVAILABLE_SYMBOLS,
  TIMEFRAMES,
  generateCandles,
  getSymbolName,
  type Timeframe,
} from "@/lib/mockData";

export function ChartWorkspace() {
  const [symbol, setSymbol] = useState("BTCUSD");
  const [timeframe, setTimeframe] = useState<Timeframe>("1H");

  const candles = useMemo(
    () => generateCandles(symbol, timeframe, 320),
    [symbol, timeframe]
  );

  const last = candles[candles.length - 1];
  const prev = candles[candles.length - 2];
  const change = last && prev ? last.close - prev.close : 0;
  const changePct = last && prev ? (change / prev.close) * 100 : 0;
  const isUp = change >= 0;

  return (
    <div className="flex h-full flex-col bg-[#0b0e11]">
      {/* Top bar */}
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-[#1e2329] bg-[#12161c] px-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded bg-[#2962ff] text-sm font-bold text-white">
              S
            </div>
            <span className="text-sm font-semibold tracking-tight text-white">
              SeeTrades
            </span>
          </div>

          {/* Symbol selector */}
          <div className="flex items-center gap-1 rounded-md border border-[#1e2329] bg-[#0b0e11] p-0.5">
            {AVAILABLE_SYMBOLS.map((s) => (
              <button
                key={s}
                onClick={() => setSymbol(s)}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                  symbol === s
                    ? "bg-[#2962ff] text-white"
                    : "text-[#848e9c] hover:bg-[#1e2329] hover:text-white"
                }`}
              >
                {s.replace("USD", "")}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#848e9c]">
          <span className="hidden sm:inline">Mock data · Free forever</span>
        </div>
      </header>

      {/* Symbol info + timeframes */}
      <div className="flex shrink-0 items-center justify-between border-b border-[#1e2329] bg-[#0b0e11] px-4 py-2">
        <div className="flex items-baseline gap-3">
          <h1 className="text-lg font-semibold text-white">
            {symbol}
            <span className="ml-2 text-sm font-normal text-[#848e9c]">
              {getSymbolName(symbol)}
            </span>
          </h1>
          {last && (
            <div className="flex items-baseline gap-2">
              <span
                className={`text-xl font-semibold tabular-nums ${
                  isUp ? "text-[#0ecb81]" : "text-[#f6465d]"
                }`}
              >
                {last.close.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 4,
                })}
              </span>
              <span
                className={`text-sm tabular-nums ${
                  isUp ? "text-[#0ecb81]" : "text-[#f6465d]"
                }`}
              >
                {isUp ? "+" : ""}
                {change.toFixed(2)} ({isUp ? "+" : ""}
                {changePct.toFixed(2)}%)
              </span>
            </div>
          )}
        </div>

        {/* Timeframe buttons */}
        <div className="flex items-center gap-0.5 rounded-md border border-[#1e2329] bg-[#12161c] p-0.5">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf.value}
              onClick={() => setTimeframe(tf.value)}
              className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                timeframe === tf.value
                  ? "bg-[#2962ff] text-white"
                  : "text-[#848e9c] hover:bg-[#1e2329] hover:text-white"
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart area */}
      <div className="relative min-h-0 flex-1">
        <Chart candles={candles} height={typeof window !== "undefined" ? window.innerHeight - 96 : 600} />
      </div>

      {/* Footer status */}
      <footer className="flex h-7 shrink-0 items-center justify-between border-t border-[#1e2329] bg-[#12161c] px-4 text-[11px] text-[#5e6673]">
        <div className="flex gap-4">
          <span>O {last?.open.toFixed(2)}</span>
          <span>H {last?.high.toFixed(2)}</span>
          <span>L {last?.low.toFixed(2)}</span>
          <span>C {last?.close.toFixed(2)}</span>
          <span>Vol {last?.volume.toLocaleString()}</span>
        </div>
        <span>SeeTrades · Free charting</span>
      </footer>
    </div>
  );
}
