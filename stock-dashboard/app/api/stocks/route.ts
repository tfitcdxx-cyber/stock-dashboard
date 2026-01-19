import { NextResponse } from "next/server";

const TICKERS = ["NVDA", "TSLA", "PLTR", "RKLB"];

export async function GET() {
  const results = await Promise.all(
    TICKERS.map(async (t) => {
      const res = await fetch(
        `https://query1.finance.yahoo.com/v8/finance/chart/${t}`
      );
      const json = await res.json();
      const meta = json.chart.result[0].meta;

      return {
        ticker: t,
        price: meta.regularMarketPrice,
        prev: meta.previousClose,
        change:
          ((meta.regularMarketPrice - meta.previousClose) /
            meta.previousClose) *
          100,
      };
    })
  );

  return NextResponse.json(results);
}
