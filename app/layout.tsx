import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Footer } from '@/components/site/Footer'
import { SiteNav } from '@/components/site/SiteNav'
import { ThemeProvider } from '@/components/site/ThemeProvider'
import { site } from '@/lib/site'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="bg-bg font-sans text-base leading-[1.6] text-ink antialiased">
        <ThemeProvider>
          <SiteNav />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
