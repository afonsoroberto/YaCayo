import type { Metadata } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import './globals.css'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import CursorSpotlight from '@/components/ui/CursorSpotlight'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
})
const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})

export const metadata: Metadata = {
  title: 'YaCayó · VE - Pagos conciliados en segundos',
  description: 'Verifica. Concilia. Continúa. Hecho para cómo paga Venezuela.',
  icons: {
    icon: '/favicon.svg',
    apple: '/yacayo-icon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <CursorSpotlight />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  )
}
