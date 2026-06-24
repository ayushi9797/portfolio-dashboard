import axios from "axios"

export async function fetchAllCMPs(
  tickers: string[]
): Promise<Record<string, number | null>> {
  const results: Record<string, number | null> = {}

  // Convert HDFCBANK.NS → HDFCBANK for NSE API
  const nseSymbols = tickers.map((t) => t.replace(".NS", ""))

  await Promise.all(
    nseSymbols.map(async (symbol, index) => {
      const ticker = tickers[index]
      try {
        const { data } = await axios.get(
          `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}`,
          {
            headers: {
              "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
              "Accept": "application/json",
              "Accept-Language": "en-US,en;q=0.9",
              "Origin": "https://finance.yahoo.com",
              "Referer": "https://finance.yahoo.com/",
            },
          }
        )

        const price =
          data?.chart?.result?.[0]?.meta?.regularMarketPrice ?? null
        results[ticker] = price
      } catch (err) {
        console.error(`Failed CMP for ${ticker}`)
        results[ticker] = null
      }
    })
  )

  return results
}

export async function fetchCMP(ticker: string): Promise<number | null> {
  const results = await fetchAllCMPs([ticker])
  return results[ticker]
}