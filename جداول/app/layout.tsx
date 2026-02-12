import type { Metadata } from 'next'
import { Inter, Cairo } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { Providers } from '@/providers/Providers'
import { ErrorBoundary } from '@/components/error/ErrorBoundary'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cairo = Cairo({ 
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'خبرتك | Khebratek - Connect with Experts',
  description: 'Find and connect with experts in your field. Professional expertise matching platform.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${inter.variable} ${cairo.variable} antialiased`}>
        <ErrorBoundary>
          <Providers>
            <LanguageProvider>
              <Header />
              <main className="min-h-screen">
                {children}
              </main>
              <Footer />
            </LanguageProvider>
          </Providers>
        </ErrorBoundary>
      </body>
    </html>
  )
}

