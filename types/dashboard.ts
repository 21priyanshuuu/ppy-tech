export interface TransactionSnapshot {
  inflow: number
  outflow: number
  inflowCount: number
  outflowCount: number
}

export interface TodoItem {
  id: string
  type: "birthday" | "transaction"
  title: string
  description: string
  date: string
  status: "pending" | "wished" | "reminded"
}

export interface Scheme {
  name: string
  percentage: number
  nav: number
}

export interface AssetsUnderManagement {
  totalValue: number
  equity: number
  cash: number
  debt: number
  topSchemes: Scheme[]
}

export interface MarketData {
  nse: {
    value: number
    change: number
    changePercent: number
  }
  bse: {
    value: number
    change: number
    changePercent: number
  }
  yesterdaysSales: number
  todaysAum: number
}

export interface LeadChannel {
  name: string
  percentage: number
  count: number
}

export interface LeadsOverview {
  totalInvestors: number
  activeInvestors: number
  dormantInvestors: number
  channels: LeadChannel[]
  prospectComposition: {
    sip: number
    due: number
    expired: number
    ceased: number
    lumpsum: number
    fundsRolledOver: number
  }
}

export interface DashboardData {
  transactionSnapshot: TransactionSnapshot
  todos: TodoItem[]
  assetsUnderManagement: AssetsUnderManagement
  marketData: MarketData
  leadsOverview: LeadsOverview
}

export interface Investor {
  id: string
  name: string
  email: string
  phone: string
  totalInvestment: number
  schemes: string[]
  status: "active" | "dormant"
  joinDate: string
}
