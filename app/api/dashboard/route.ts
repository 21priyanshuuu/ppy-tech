import { NextResponse } from "next/server"
import type { DashboardData } from "@/types/dashboard"

// Mock data for the dashboard
const mockDashboardData: DashboardData = {
  transactionSnapshot: {
    inflow: 5.2,
    outflow: 3.2,
    inflowCount: 24,
    outflowCount: 24,
  },
  todos: [
    {
      id: "1",
      type: "birthday",
      title: "Birthday Alerts",
      description: "Ramesh Kumar's birthday is tomorrow 23/11/2016, Best Forget to Wish",
      date: "2024-11-23",
      status: "pending",
    },
    {
      id: "2",
      type: "birthday",
      title: "Birthday Alerts",
      description: "Dinesh Kumar's birthday is tomorrow 23/11/2016, Best Forget to Wish",
      date: "2024-11-23",
      status: "pending",
    },
    {
      id: "3",
      type: "birthday",
      title: "Birthday Alerts",
      description: "Mukesh Bhatana's birthday is tomorrow 23/11/2016, Best Forget to Wish",
      date: "2024-11-23",
      status: "pending",
    },
    {
      id: "4",
      type: "transaction",
      title: "Pending Transactions",
      description: "Todays sales 5 are in pending Switch Transactions",
      date: "2024-11-22",
      status: "pending",
    },
    {
      id: "5",
      type: "transaction",
      title: "Pending Transactions",
      description: "S.K. Paul has pending Redemption Transaction",
      date: "2024-11-22",
      status: "pending",
    },
  ],
  assetsUnderManagement: {
    totalValue: 5.5,
    equity: 44,
    cash: 32,
    debt: 24,
    topSchemes: [
      { name: "HDFC Equity Fund", percentage: 1.2, nav: 245.67 },
      { name: "HDFC Advantage Fund", percentage: 2.1, nav: 189.45 },
      { name: "HDFC Balanced Fund", percentage: 1.7, nav: 156.78 },
      { name: "HDFC Capital Builder Fund", percentage: 1.0, nav: 234.56 },
      { name: "HDFC Core Eq Satellite Fund", percentage: 2.6, nav: 178.9 },
    ],
  },
  marketData: {
    nse: {
      value: 8625.7,
      change: 12.5,
      changePercent: 0.14,
    },
    bse: {
      value: 27930.21,
      change: 145.3,
      changePercent: 0.52,
    },
    yesterdaysSales: 50234,
    todaysAum: 20.45,
  },
  leadsOverview: {
    totalInvestors: 3000,
    activeInvestors: 1237,
    dormantInvestors: 1763,
    channels: [
      { name: "Email", percentage: 12, count: 360 },
      { name: "Social Media", percentage: 18, count: 540 },
      { name: "WhatsApp", percentage: 70, count: 2100 },
    ],
    prospectComposition: {
      sip: 267,
      due: 30,
      expired: 30,
      ceased: 20,
      lumpsum: 12,
      fundsRolledOver: 8,
    },
  },
}

export async function GET() {
  try {
    return NextResponse.json(mockDashboardData)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch dashboard data" }, { status: 500 })
  }
}
