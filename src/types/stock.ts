export type Stock = {
  id: number
  name: string
  ticker: string
  exchange: string
  sector: string
  purchasePrice: number
  qty: number
  investment: number
  cmp?: number | null
  presentValue?: number | null
  gainLoss?: number | null
  gainLossPercent?: number | null
  pe?: number | null
  latestEarnings?: number | null
}

export type SectorSummary = {
  sector: string
  totalInvestment: number
  totalPresentValue: number
  totalGainLoss: number
  stocks: Stock[]
}
