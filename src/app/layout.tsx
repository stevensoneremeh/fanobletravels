import type { Metadata, Viewport } from 'next'
import { Fraunces, DM_Sans } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollMotion from '@/components/ScrollMotion'

const display = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  axes: ['opsz'],
})

const body = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: {
    default: 'Fanoble Travels | Journeys, well considered.',
    template: '%s | Fanoble Travels',
  },
  description: 'IATA accredited travel support for pilgrimage, medical travel and international trade fairs.',
  metadataBase: new URL('https://fanobletravels.com'),
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#06201c',
}

// Marks the document as motion-capable before first paint so reveal items
// never flash in and then jump. Skipped when reduced motion is requested, and
// self-clears if the motion runtime never attaches so content can't stay hidden.
const motionBootScript = [
  "try{",
  "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){",
  "var d=document.documentElement;",
  "d.classList.add('motion-ready');",
  "setTimeout(function(){if(!d.dataset.motionBound)d.classList.remove('motion-ready')},2500);",
  "}",
  "}catch(e){}",
].join('')

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <ScrollMotion />
      </body>
    </html>
  )
}
