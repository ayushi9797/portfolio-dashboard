import { Stock } from "@/types/stock"

export const stocks: Stock[] = [
  // FINANCIAL SECTOR
  { id: 1, name: "HDFC Bank", ticker: "HDFCBANK.NS", exchange: "HDFCBANK", sector: "Financial Sector", purchasePrice: 1490, qty: 50, investment: 74500 },
  { id: 2, name: "Bajaj Finance", ticker: "BAJFINANCE.NS", exchange: "BAJFINANCE", sector: "Financial Sector", purchasePrice: 6466, qty: 15, investment: 96990 },
  { id: 3, name: "ICICI Bank", ticker: "ICICIBANK.NS", exchange: "532174", sector: "Financial Sector", purchasePrice: 780, qty: 84, investment: 65520 },
  { id: 4, name: "Bajaj Housing", ticker: "BAJAJHFL.NS", exchange: "544252", sector: "Financial Sector", purchasePrice: 130, qty: 504, investment: 65520 },
  { id: 5, name: "Savani Financials", ticker: "SAVANIFINANCIALS.BO", exchange: "511577", sector: "Financial Sector", purchasePrice: 24, qty: 1080, investment: 25920 },

  // TECH SECTOR
  { id: 6, name: "Affle India", ticker: "AFFLE.NS", exchange: "AFFLE", sector: "Tech Sector", purchasePrice: 1151, qty: 50, investment: 57550 },
  { id: 7, name: "LTI Mindtree", ticker: "LTIM.NS", exchange: "LTIM", sector: "Tech Sector", purchasePrice: 4775, qty: 16, investment: 76400 },
  { id: 8, name: "KPIT Tech", ticker: "KPITTECH.NS", exchange: "542651", sector: "Tech Sector", purchasePrice: 672, qty: 61, investment: 40992 },
  { id: 9, name: "Tata Tech", ticker: "TATATECH.NS", exchange: "544028", sector: "Tech Sector", purchasePrice: 1072, qty: 63, investment: 67536 },
  { id: 10, name: "BLS E-Services", ticker: "BLS.NS", exchange: "544107", sector: "Tech Sector", purchasePrice: 232, qty: 191, investment: 44312 },
  { id: 11, name: "Tanla Platforms", ticker: "TANLA.NS", exchange: "532790", sector: "Tech Sector", purchasePrice: 1134, qty: 45, investment: 51030 },

  // CONSUMER SECTOR
  { id: 12, name: "Dmart", ticker: "DMART.NS", exchange: "DMART", sector: "Consumer Sector", purchasePrice: 3777, qty: 27, investment: 101979 },
  { id: 13, name: "Tata Consumer", ticker: "TATACONSUM.NS", exchange: "532540", sector: "Consumer Sector", purchasePrice: 845, qty: 90, investment: 76050 },
  { id: 14, name: "Pidilite", ticker: "PIDILITIND.NS", exchange: "500331", sector: "Consumer Sector", purchasePrice: 2376, qty: 36, investment: 85536 },

  // POWER SECTOR
  { id: 15, name: "Tata Power", ticker: "TATAPOWER.NS", exchange: "500400", sector: "Power Sector", purchasePrice: 224, qty: 225, investment: 50400 },
  { id: 16, name: "KPI Green", ticker: "KPIGREEN.NS", exchange: "542323", sector: "Power Sector", purchasePrice: 875, qty: 50, investment: 43750 },
  { id: 17, name: "Suzlon", ticker: "SUZLON.NS", exchange: "532667", sector: "Power Sector", purchasePrice: 44, qty: 450, investment: 19800 },
  { id: 18, name: "Gensol Engineering", ticker: "GENSOL.NS", exchange: "542851", sector: "Power Sector", purchasePrice: 998, qty: 45, investment: 44910 },

  // PIPE SECTOR
  { id: 19, name: "Hariom Pipes", ticker: "HARIOMPIPE.NS", exchange: "543517", sector: "Pipe Sector", purchasePrice: 580, qty: 60, investment: 34800 },
  { id: 20, name: "Astral", ticker: "ASTRAL.NS", exchange: "ASTRAL", sector: "Pipe Sector", purchasePrice: 1517, qty: 56, investment: 84952 },
  { id: 21, name: "Polycab", ticker: "POLYCAB.NS", exchange: "542652", sector: "Pipe Sector", purchasePrice: 2818, qty: 28, investment: 78904 },

  // OTHERS
  { id: 22, name: "Clean Science", ticker: "CLEAN.NS", exchange: "543318", sector: "Others", purchasePrice: 1610, qty: 32, investment: 51520 },
  { id: 23, name: "Deepak Nitrite", ticker: "DEEPAKNTR.NS", exchange: "506401", sector: "Others", purchasePrice: 2248, qty: 27, investment: 60696 },
  { id: 24, name: "Fine Organic", ticker: "FINEORG.NS", exchange: "541557", sector: "Others", purchasePrice: 4284, qty: 16, investment: 68544 },
  { id: 25, name: "Gravita India", ticker: "GRAVITA.NS", exchange: "533282", sector: "Others", purchasePrice: 2037, qty: 8, investment: 16296 },
  { id: 26, name: "SBI Life", ticker: "SBILIFE.NS", exchange: "540719", sector: "Others", purchasePrice: 1197, qty: 49, investment: 58653 },
]