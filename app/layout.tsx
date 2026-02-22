import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Saving Goal',
  description: 'Track your progress, reach your dreams',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
