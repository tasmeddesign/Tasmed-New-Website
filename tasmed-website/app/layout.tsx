import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

// next/font self-hosts both fonts — no external request sent to Google at runtime.
// Each font exposes a CSS variable that @theme inline picks up in globals.css.

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair', // consumed by @theme inline → --font-heading
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',    // consumed by @theme inline → --font-body
})

export const metadata: Metadata = {
  title: 'TasMed Lab — Pharmaceutical Excellence',
  description:
    'TasMed Lab is a leading pharmaceutical company committed to delivering quality medicines and healthcare solutions globally.',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // Font variables land on <html> so every element in the tree can inherit them
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-warm-white antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
