import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { DashboardProvider } from "@/components/dashboard-context"
import { ToastProvider } from "@/components/toast-provider"
import "./globals.css"

export const metadata: Metadata = {
  title: "Financial Dashboard",
  description: "A comprehensive financial dashboard for managing investments and investors",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        <DashboardProvider>
          {children}
          <ToastProvider />
        </DashboardProvider>
      </body>
    </html>
  )
}
