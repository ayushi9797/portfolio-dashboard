import axios from "axios"
import * as cheerio from "cheerio"

type Fundamentals = {
  pe: number | null
  latestEarnings: number | null
}

export async function fetchFundamentals(
  exchange: string,
  ticker: string
): Promise<Fundamentals> {
  try {
    const symbol = ticker.replace(".NS", "")
    const url = `https://www.google.com/finance/quote/${symbol}:NSE`

    const { data } = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    })

    const $ = cheerio.load(data)

    let pe: number | null = null
    let latestEarnings: number | null = null

    $("[data-attrid]").each((_, element) => {
      const label = $(element).find(".mfs").text().trim()
      const value = $(element).find(".P6K39c").text().trim()

      if (label.toLowerCase().includes("p/e ratio")) {
        pe = parseFloat(value.replace(/,/g, "")) || null
      }

      if (
        label.toLowerCase().includes("eps") ||
        label.toLowerCase().includes("earnings per share")
      ) {
        latestEarnings = parseFloat(value.replace(/,/g, "")) || null
      }
    })

    return { pe, latestEarnings }
  } catch (error) {
    console.error(`Failed to fetch fundamentals for ${ticker}:`, error)
    return { pe: null, latestEarnings: null }
  }
}

export async function fetchAllFundamentals(
  stocks: { ticker: string; exchange: string }[]
): Promise<Record<string, Fundamentals>> {
  const results: Record<string, Fundamentals> = {}

  for (const stock of stocks) {
    results[stock.ticker] = await fetchFundamentals(
      stock.exchange,
      stock.ticker
    )
    await new Promise((resolve) => setTimeout(resolve, 500))
  }

  return results
}
