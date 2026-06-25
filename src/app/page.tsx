"use client";

import { useEffect, useState } from "react";
import { SectorSummary } from "../types/stock";

type PortfolioData = {
  success: boolean;
  lastUpdated: string;
  summary: {
    totalInvestment: number;
    totalPresentValue: number;
    totalGainLoss: number;
  };
  sectors: SectorSummary[];
};

export default function Home() {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadPortfolio() {
    try {
      const res = await fetch("/api/portfolio");
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      setData(json);
      setError(null);
    } catch (err) {
      setError("Failed to load portfolio data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPortfolio();
    const interval = setInterval(loadPortfolio, 15000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 text-lg">Fetching live market data...</p>
      </div>
    );
  }
  if (error || !data) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <p className="text-red-400 text-xl">{error}</p>
      </div>
    );
  }

  const { summary, sectors, lastUpdated } = data;

  return (
    <main className="min-h-screen bg-gray-950 text-white p-6">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Portfolio Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">
          Last updated: {new Date(lastUpdated).toLocaleTimeString()}
          <span className="ml-2 text-green-400 animate-pulse">● Live</span>
          <button
            onClick={loadPortfolio}
            className="ml-3 text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded hover:bg-gray-700"
          >
            ↻ Refresh
          </button>
        </p>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-gray-800 rounded-xl p-5">
          <p className="text-gray-400 text-sm">Total Investment</p>
          <p className="text-white text-2xl font-bold mt-1">
            ₹{summary.totalInvestment.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="bg-gray-800 rounded-xl p-5">
          <p className="text-gray-400 text-sm">Present Value</p>
          <p className="text-white text-2xl font-bold mt-1">
            ₹{summary.totalPresentValue.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="bg-gray-800 rounded-xl p-5">
          <p className="text-gray-400 text-sm">Total Gain / Loss</p>
          <p
            className={`text-2xl font-bold mt-1 ${summary.totalGainLoss >= 0 ? "text-green-400" : "text-red-400"}`}
          >
            {summary.totalGainLoss >= 0 ? "+" : ""}₹
            {summary.totalGainLoss.toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      {/* SECTOR TABLES */}
      {sectors.map((sector) => (
        <div key={sector.sector} className="mb-10">
          {/* Sector Header */}
          <div className="flex flex-wrap items-center justify-between bg-gray-800 rounded-t-xl px-5 py-3 gap-2">
            <h2 className="text-lg font-semibold text-blue-400">
              {sector.sector}
            </h2>
            <div className="flex gap-6 text-sm">
              <span className="text-gray-400">
                Invested:{" "}
                <span className="text-white font-medium">
                  ₹{sector.totalInvestment.toLocaleString("en-IN")}
                </span>
              </span>
              <span className="text-gray-400">
                Present:{" "}
                <span className="text-white font-medium">
                  ₹{sector.totalPresentValue.toLocaleString("en-IN")}
                </span>
              </span>
              <span className="text-gray-400">
                G/L:{" "}
                <span
                  className={
                    sector.totalGainLoss >= 0
                      ? "text-green-400 font-medium"
                      : "text-red-400 font-medium"
                  }
                >
                  {sector.totalGainLoss >= 0 ? "+" : ""}₹
                  {sector.totalGainLoss.toLocaleString("en-IN")}
                </span>
              </span>
            </div>
          </div>

          {/* Stock Table */}
          <div className="overflow-x-auto rounded-b-xl border border-gray-700">
            <table className="w-full text-sm">
              <thead className="bg-gray-700 text-gray-300">
                <tr>
                  <th className="px-4 py-3 text-left">Stock</th>
                  <th className="px-4 py-3 text-right">Buy Price</th>
                  <th className="px-4 py-3 text-right">Qty</th>
                  <th className="px-4 py-3 text-right">Investment</th>
                  <th className="px-4 py-3 text-right">CMP</th>
                  <th className="px-4 py-3 text-right">Present Value</th>
                  <th className="px-4 py-3 text-right">Gain / Loss</th>
                  <th className="px-4 py-3 text-right">G/L %</th>
                  <th className="px-4 py-3 text-right">P/E</th>
                  <th className="px-4 py-3 text-right">EPS</th>
                  <th className="px-4 py-3 text-right">Portfolio %</th>
                </tr>
              </thead>
              <tbody>
                {sector.stocks.map((stock, index) => (
                  <tr
                    key={stock.id}
                    className={index % 2 === 0 ? "bg-gray-900" : "bg-gray-800"}
                  >
                    <td className="px-4 py-3 font-medium text-white">
                      <div>{stock.name}</div>
                      <div className="text-gray-500 text-xs">
                        {stock.exchange}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right text-gray-300">
                      ₹{stock.purchasePrice.toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-300">
                      {stock.qty}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-300">
                      ₹{stock.investment.toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-3 text-right text-white font-medium">
                      {stock.cmp
                        ? `₹${stock.cmp.toLocaleString("en-IN")}`
                        : "—"}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-300">
                      {stock.presentValue
                        ? `₹${stock.presentValue.toLocaleString("en-IN")}`
                        : "—"}
                    </td>
                    <td
                      className={`px-4 py-3 text-right font-medium ${(stock.gainLoss ?? 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                    >
                      {stock.gainLoss != null
                        ? `${stock.gainLoss >= 0 ? "+" : ""}₹${stock.gainLoss.toLocaleString("en-IN")}`
                        : "—"}
                    </td>
                    <td
                      className={`px-4 py-3 text-right font-medium ${(stock.gainLossPercent ?? 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                    >
                      {stock.gainLossPercent != null
                        ? `${stock.gainLossPercent >= 0 ? "+" : ""}${stock.gainLossPercent.toFixed(2)}%`
                        : "—"}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-300">
                      {stock.pe ? stock.pe.toFixed(2) : "—"}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-300">
                      {stock.latestEarnings
                        ? stock.latestEarnings.toFixed(2)
                        : "—"}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-300">
                      {(
                        (stock.investment / summary.totalInvestment) *
                        100
                      ).toFixed(2)}
                      %
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </main>
  );
}
