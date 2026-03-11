import React from "react"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { ThemeProvider } from "@/components/ThemeProvider"
import ScrollProgress from "@/components/ScrollProgress"
import CursorGlow from "@/components/CursorGlow"
import MobileBottomNav from "@/components/MobileBottomNav"

// Metadata (JS version – no TypeScript)
export const metadata = {
  title: "TechPulse - Tech Articles Platform",
  description:
    "TechPulse shares tech-related articles edited by Prarthana PN across AI, startups, gadgets, development, and cybersecurity.",
  generator: "v0.app",
  icons: {
    icon: "/logo_black.png",
    apple: "/logo_black.png",
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Material Symbols (modern icons like YouTube) */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-200..200"
        />
      </head>

      <body className="font-sans antialiased">
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-card focus:text-foreground focus:border focus:border-border"
            >
              Skip to content
            </a>
            <ScrollProgress />
            <CursorGlow />
            <Header />
            <main id="main-content" className="flex-1">{children}</main>
            <Footer />
            <MobileBottomNav />
          </div>
        </ThemeProvider>


      </body>
    </html>
  )
}
