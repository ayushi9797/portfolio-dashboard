# Portfolio Dashboard

A live stock portfolio tracker built with Next.js, TypeScript, and Tailwind CSS.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Features
- Live CMP fetched from Yahoo Finance every 15 seconds
- P/E Ratio and EPS from Google Finance
- Sector-wise grouping with totals
- Green/Red Gain/Loss indicators
- Fully responsive layout

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- yahoo-finance2
- axios + cheerio (Google Finance scraping)
