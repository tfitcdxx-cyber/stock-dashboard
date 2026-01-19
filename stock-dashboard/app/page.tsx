"use client";

import { useEffect, useState } from "react";

/* 1) กำหนดโครงสร้างข้อมูลหุ้น */
type Stock = {
  ticker: string;
  price: number;
  change: number | null;
};

export default function Dashboard() {
  /* 2) State เก็บข้อมูลหุ้นจาก API */
  const [stocks, setStocks] = useState<Stock[]>([]);

  /* 3) โหลดข้อมูลจาก backend ตอนเปิดหน้า */
useEffect(() => {
  const load = () => {
    fetch("/api/stocks")
      .then((res) => res.json())
      .then(setStocks)
      .catch(console.error);
  };

  load(); // โหลดทันที
  const timer = setInterval(load, 30000); // ทุก 30 วิ

  return () => clearInterval(timer);
}, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <h1 className="text-2xl mb-4">⚡ Stock Dashboard</h1>

      <table className="w-full border-collapse">
        <thead className="text-slate-400">
          <tr>
            <th className="text-left py-2">Ticker</th>
            <th className="text-left py-2">Price</th>
            <th className="text-left py-2">%Change</th>
          </tr>
        </thead>

        <tbody>
          {stocks.map((s) => (
            <tr
              key={s.ticker}
              className="border-b border-slate-800"
            >
              <td className="py-2">{s.ticker}</td>

              <td className="py-2">
                {typeof s.price === "number"
                  ? `$${s.price.toFixed(2)}`
                  : "--"}
              </td>

              <td
                className={`py-2 ${
                  typeof s.change === "number" && s.change >= 0
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {typeof s.change === "number"
                  ? `${s.change.toFixed(2)}%`
                  : "--"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
