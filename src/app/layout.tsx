import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Creatorly - Influencer Marketing on Autopilot",
  description: "AI that finds creators, negotiates deals, and tracks real revenue — so you can focus on growth. Join the waitlist for early access.",
  keywords: ["influencer marketing", "creator CRM", "AI outreach", "influencer ROI", "micro-influencer"],
  authors: [{ name: "Creatorly" }],
  openGraph: {
    title: "Creatorly - Influencer Marketing on Autopilot",
    description: "AI that finds creators, negotiates deals, and tracks real revenue — so you can focus on growth.",
    type: "website",
    locale: "en_US",
    siteName: "Creatorly",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creatorly - Influencer Marketing on Autopilot",
    description: "AI that finds creators, negotiates deals, and tracks real revenue.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
