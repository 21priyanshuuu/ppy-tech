import type { DashboardData, Investor } from "@/types/dashboard";

// Determine API base URL depending on environment
const API_BASE_URL =
  typeof window === "undefined"
    ? `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api`
    : "/api";

// Common fetch wrapper
async function fetchJSON<T>(url: string): Promise<T> {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Failed to fetch: ${url}`);
  }
  return response.json();
}

export async function fetchDashboardData(): Promise<DashboardData> {
  return fetchJSON<DashboardData>(`${API_BASE_URL}/dashboard`);
}

export async function fetchInvestors(scheme?: string): Promise<{ investors: Investor[]; total: number }> {
  const url = scheme
    ? `${API_BASE_URL}/investors?scheme=${encodeURIComponent(scheme)}`
    : `${API_BASE_URL}/investors`;
  return fetchJSON<{ investors: Investor[]; total: number }>(url);
}

export async function fetchMarketSummary() {
  return fetchJSON(`${API_BASE_URL}/market-summary`);
}

export async function fetchTransactions() {
  return fetchJSON(`${API_BASE_URL}/transactions`);
}
