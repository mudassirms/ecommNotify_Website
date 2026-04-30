import type { Metadata } from 'next'
import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400','500','600','700','800','900'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'eCommNotify — Multi-Marketplace Seller Intelligence',
  description:
    'One dashboard. Every marketplace. Zero surprises. Automated alerts for Amazon, Flipkart, Meesho sellers.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}