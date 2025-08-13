import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Simulate market data calculation
    const baseNSE = 8613.2
    const baseBSE = 27784.91

    const nseChange = Math.random() * 50 - 25 // Random change between -25 and +25
    const bseChange = Math.random() * 200 - 100 // Random change between -100 and +100

    const marketSummary = {
      nse: {
        value: baseNSE + nseChange,
        change: nseChange,
        changePercent: (nseChange / baseNSE) * 100,
      },
      bse: {
        value: baseBSE + bseChange,
        change: bseChange,
        changePercent: (bseChange / baseBSE) * 100,
      },
      lastUpdated: new Date().toISOString(),
    }

    return NextResponse.json(marketSummary)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch market summary" }, { status: 500 })
  }
}
