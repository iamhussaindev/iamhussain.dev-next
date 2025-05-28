import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { ReactLenis } from 'lenis/react'
import { Suspense } from 'react'
import ToastContainer from '@components/ui/molecules/ToastContainer'

const satoshi = localFont({
  src: '../assets/fonts/Satoshi-Variable.woff2',
  variable: '--font-satoshi',
})

const clashDisplay = localFont({
  src: '../assets/fonts/ClashDisplay-Variable.woff2',
  variable: '--font-clash-display',
})

export const metadata: Metadata = {
  title: 'Hussain Dehgamwala',
  description: 'Hussain Dehgamwala',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" style={{ colorScheme: 'light' }}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      </head>
      <body suppressHydrationWarning className={`${satoshi.variable} ${clashDisplay.variable} relative`}>
        <ReactLenis root>
          <Suspense fallback={<div>Loading...</div>}>
            <ToastContainer />
            {children}
          </Suspense>
        </ReactLenis>
      </body>
    </html>
  )
}
