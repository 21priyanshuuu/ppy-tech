import { NextResponse } from "next/server"
import type { Investor } from "@/types/dashboard"

const mockInvestors: Investor[] = [
  {
    id: "1",
    name: "Ramesh Kumar",
    email: "ramesh.kumar@email.com",
    phone: "+91 9876543210",
    totalInvestment: 250000,
    schemes: ["HDFC Equity Fund", "HDFC Balanced Fund"],
    status: "active",
    joinDate: "2023-01-15",
  },
  {
    id: "2",
    name: "Dinesh Kumar",
    email: "dinesh.kumar@email.com",
    phone: "+91 9876543211",
    totalInvestment: 180000,
    schemes: ["HDFC Advantage Fund"],
    status: "active",
    joinDate: "2023-03-22",
  },
  {
    id: "3",
    name: "Mukesh Bhatana",
    email: "mukesh.bhatana@email.com",
    phone: "+91 9876543212",
    totalInvestment: 320000,
    schemes: ["HDFC Capital Builder Fund", "HDFC Core Eq Satellite Fund"],
    status: "dormant",
    joinDate: "2022-11-08",
  },
  {
    id: "4",
    name: "S.K. Paul",
    email: "sk.paul@email.com",
    phone: "+91 9876543213",
    totalInvestment: 150000,
    schemes: ["HDFC Balanced Fund"],
    status: "active",
    joinDate: "2023-06-10",
  },
]

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const scheme = searchParams.get("scheme")

    let filteredInvestors = mockInvestors

    if (scheme) {
      filteredInvestors = mockInvestors.filter((investor) => investor.schemes.includes(scheme))
    }

    return NextResponse.json({
      investors: filteredInvestors,
      total: filteredInvestors.length,
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch investors" }, { status: 500 })
  }
}
