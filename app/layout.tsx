import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'View3D — Interactive 3D for E-commerce',
  description: 'Upload product photos, get an interactive 3D viewer in 60 seconds. Embed it on any store with one line of code.',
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
