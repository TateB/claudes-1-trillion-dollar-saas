import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SYNAPSE.ai | The $1 Trillion SaaS',
  description: 'The most valuable software company in human history. No compromises. No mercy.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
