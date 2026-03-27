import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'The Scooter Man — Electric Scooter Repair Miami',
  description:
    "Miami's #1 electric scooter repair service. We come to you — anytime, anywhere. Certified experts, original parts, no hidden fees.",
  keywords: 'electric scooter repair Miami, scooter fix Miami, e-scooter repair near me',
  openGraph: {
    title: 'The Scooter Man — Electric Scooter Repair Miami',
    description: 'Fast, reliable electric scooter repair in Miami. We come to you.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
