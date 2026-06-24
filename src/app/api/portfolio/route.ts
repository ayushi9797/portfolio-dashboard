import { NextResponse } from "next/server"
import { stocks } from "@/data/stocks"
import { fetchAllCMPs } from "@/lib/fetchCMP"
import { fetchAllFundamentals } from "@/lib/fetchFundamentals"
import { Stock, SectorSummary } from "@/types/stock"

export async function GET() {
  try {
    const tickers = stocks.map((s) => s.ticker)

    const [cmps, fundamentals] = await Promise.all([
      fetchAllCMPs(tickers),
      fetchAllFundamentals(
        stocks.map((s) => ({ ticker: s.ticker, exchange: s.exchange }))
      ),
    ])

    const enrichedStocks: Stock[] = stocks.map((stock) => {
      const cmp = cmps[stock.ticker] ?? null
      const presentValue = cmp ? cmp * stock.qty : null
      const gainLoss = presentValue ? presentValue - stock.investment : null
      const gainLossPercent = gainLoss
        ? (gainLoss / stock.investment) * 100
        : null
      const { pe, latestEarnings } = fundamentals[stock.ticker] ?? {
        pe: null,
        latestEarnings: null,
      }

      return {
        ...stock,
        cmp,
        presentValue,
        gainLoss,
        gainLossPercent,
        pe,
        latestEarnings,
      }
    })

    const sectorMap: Record<string, Stock[]> = {}
    enrichedStocks.forEach((stock) => {
      if (!sectorMap[stock.sector]) {
        sectorMap[stock.sector] = []
      }
      sectorMap[stock.sector].push(stock)
    })

    const sectors: SectorSummary[] = Object.entries(sectorMap).map(
      ([sector, sectorStocks]) => {
        const totalInvestment = sectorStocks.reduce(
          (sum, s) => sum + s.investment, 0
        )
        const totalPresentValue = sectorStocks.reduce(
          (sum, s) => sum + (s.presentValue ?? 0), 0
        )
        const totalGainLoss = totalPresentValue - totalInvestment

        return {
          sector,
          totalInvestment,
          totalPresentValue,
          totalGainLoss,
          stocks: sectorStocks,
        }
      }
    )

    const totalInvestment = enrichedStocks.reduce(
      (sum, s) => sum + s.investment, 0
    )
    const totalPresentValue = enrichedStocks.reduce(
      (sum, s) => sum + (s.presentValue ?? 0), 0
    )
    const totalGainLoss = totalPresentValue - totalInvestment

    return NextResponse.json({
      success: true,
      lastUpdated: new Date().toISOString(),
      summary: { totalInvestment, totalPresentValue, totalGainLoss },
      sectors,
    })
  } catch (error) {
    console.error("Portfolio API error:", error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch portfolio data" },
      { status: 500 }
    )
  }
}
