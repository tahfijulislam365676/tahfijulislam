import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { getPublic } from '@/lib/db'
import { fontClassesFor } from '@/lib/fonts'
import { isLocale, tr } from '@/lib/i18n'
import '../../globals.css'

const SITE_URL = process.env.SITE_URL || 'https://tahfijulislam.com'

export const viewport: Viewport = { themeColor: '#050816', colorScheme: 'dark', width: 'device-width', initialScale: 1 }

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const { profile, skills } = await getPublic()
  const name = tr(profile.name, lang)
  const role = tr(profile.title, lang)
  const title = `${name} | ${role}`
  const description = tr(profile.tagline, lang)
  const keywords = lang === 'bn'
    ? [name, role, 'পোর্টফোলিও', 'ওয়েব ডেভেলপার', 'বাংলাদেশ', 'ওয়েবসাইট ডেভেলপমেন্ট', ...skills.map((s) => s.name)]
    : [name, role, 'portfolio', 'web developer', 'Bangladesh', 'website development', ...skills.map((s) => s.name)]
  const image = profile.photo || '/og.png'
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    applicationName: name,
    authors: [{ name, url: SITE_URL }],
    creator: name,
    publisher: name,
    category: 'technology',
    formatDetection: { email: false, address: false, telephone: false },
    alternates: { canonical: `/${lang}`, languages: { en: '/en', bn: '/bn', 'x-default': '/en' } },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
    verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
    openGraph: {
      type: 'website', siteName: name, title, description, url: `/${lang}`,
      locale: lang === 'bn' ? 'bn_BD' : 'en_US', alternateLocale: lang === 'bn' ? 'en_US' : 'bn_BD',
      images: [{ url: image, alt: name }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/apple-touch-icon.png' },
    manifest: '/manifest.webmanifest',
  }
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return (
    <html lang={lang} className={fontClassesFor(lang)} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <noscript><style>{'.rv{opacity:1!important;transform:none!important}'}</style></noscript>
        {children}
      </body>
    </html>
  )
}
