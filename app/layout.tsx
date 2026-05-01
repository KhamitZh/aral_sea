import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "The Aral Sea — A Vanishing Ocean",
  description:
    "Once the world's fourth-largest lake, the Aral Sea has lost over 90% of its water in just six decades. Explore the history, ecological impact, and ongoing restoration efforts — and take action to help.",
  generator: "v0.app",
  openGraph: {
    title: "The Aral Sea — A Vanishing Ocean",
    description:
      "An interactive look at one of the planet's worst environmental disasters — and the people working to reverse it.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#0b1220",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background scroll-smooth">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
