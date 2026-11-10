import { Analytics } from '@vercel/analytics/next'
import { cookies } from 'next/headers'
import type { Metadata, Viewport } from 'next'
import { ThemeProvider } from '@/components/auth/theme-provider'
import './globals.css'

export const metadata: Metadata = {
  title: 'VELORA | Beauty, softly made magical',
  description: 'Join VELORA for a little more glow. Sign up or sign in to your beauty club account.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fff0f4' },
    { media: '(prefers-color-scheme: dark)', color: '#080a2c' },
  ],
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const storedTheme = (await cookies()).get('velora-theme')?.value
  const initialTheme = storedTheme === 'dark' ? 'dark' : 'light'

  return (
    <html lang="en" data-theme={initialTheme}>
      <body className="antialiased">
        <ThemeProvider initialTheme={initialTheme}>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
