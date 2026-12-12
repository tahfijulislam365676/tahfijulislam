import { Black_Ops_One, Hind_Siliguri, Inter } from 'next/font/google'

// English: Inter for text, Black Ops One for headings and the brand name.
export const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
export const brand = Black_Ops_One({ subsets: ['latin'], weight: '400', variable: '--font-brand', display: 'swap' })
// Bangla: Kalpurush is loaded from /public/fonts (see globals.css). Hind Siliguri is only the fallback.
export const hind = Hind_Siliguri({ subsets: ['bengali', 'latin'], weight: ['400', '500', '600', '700'], variable: '--font-bn', display: 'swap' })

// Used by the admin dashboard (English UI): same as before.
export const fontClasses = `${inter.variable} ${brand.variable} ${hind.variable}`

// Public site: load only the fonts each language really uses, so the other language's font files are never downloaded.
export const fontClassesFor = (lang: string) =>
  lang === 'bn' ? `${inter.variable} ${hind.variable}` : `${inter.variable} ${brand.variable}`
