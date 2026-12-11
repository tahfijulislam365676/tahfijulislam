import type { MetadataRoute } from 'next'

const SITE_URL = process.env.SITE_URL || 'https://tahfijulislam.com'
export const dynamic = 'force-dynamic'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return ['en', 'bn'].map((l) => ({
    url: `${SITE_URL}/${l}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 1,
    alternates: { languages: { en: `${SITE_URL}/en`, bn: `${SITE_URL}/bn` } },
  }))
}
