import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Creatorly - The AI that closes deals while you sleep",
  description: "Finally know which creators actually make you money. AI-powered influencer marketing that negotiates deals, tracks revenue, and scales your program.",
  keywords: ["influencer marketing", "creator CRM", "AI outreach", "influencer ROI", "micro-influencer", "creator economy"],
  authors: [{ name: "Creatorly" }],
  openGraph: {
    title: "Creatorly - The AI that closes deals while you sleep",
    description: "Finally know which creators actually make you money. AI-powered influencer marketing that negotiates deals and tracks real revenue.",
    type: "website",
    locale: "en_US",
    siteName: "Creatorly",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creatorly - The AI that closes deals while you sleep",
    description: "Finally know which creators actually make you money.",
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
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
