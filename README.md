# SeeTrades

**Free-first financial charting and technical analysis platform.**

A modern, open alternative to TradingView focused on speed, clean UX, and zero paywalls for core charting.

## Features (current)

- Interactive candlestick charts powered by [Lightweight Charts](https://www.tradingview.com/lightweight-charts/)
- Volume histogram
- Symbol switcher (crypto pairs for now)
- Multiple timeframes (1m → 1D)
- Dark finance-native theme
- Fully client-side mock data generator (realistic OHLCV)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev        # development server
npm run build      # production build
npm run start      # start production server
npm run lint       # ESLint
npm run typecheck  # TypeScript check
```

## Roadmap

- [ ] Real market data feeds (Binance, Bybit, etc.)
- [ ] Technical indicators (SMA, EMA, RSI, MACD, Bollinger, etc.)
- [ ] Drawing tools (trend lines, Fibonacci, rectangles)
- [ ] Multi-chart layouts / watchlists
- [ ] Saved layouts & cloud sync (Supabase planned)
- [ ] Alerts
- [ ] Screener
- [ ] Mobile-optimized experience

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Lightweight Charts (TradingView open source)

## License

MIT (planned)
