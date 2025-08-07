import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "flatzy - Find Your Perfect Rental Home",
  description:
    "Discover the perfect place to call home with our curated rental properties. Flats, hostels, and rooms for families, students, and professionals.",
  keywords: "rental, property, flat, hostel, room, bangalore, rent, flatzy",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
