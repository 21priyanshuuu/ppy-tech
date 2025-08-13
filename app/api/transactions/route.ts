import { NextResponse } from "next/server"

export async function GET() {
  try {
    const transactionData = {
      inflow: 5.2,
      outflow: 3.2,
      inflowCount: 24,
      outflowCount: 24,
      transactions: [
        {
          id: "1",
          type: "inflow",
          amount: 50000,
          scheme: "HDFC Equity Fund",
          date: "2024-11-22",
          investor: "Ramesh Kumar",
        },
        {
          id: "2",
          type: "outflow",
          amount: 25000,
          scheme: "HDFC Balanced Fund",
          date: "2024-11-22",
          investor: "Dinesh Kumar",
        },
      ],
    }

    return NextResponse.json(transactionData)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch transaction data" }, { status: 500 })
  }
}
