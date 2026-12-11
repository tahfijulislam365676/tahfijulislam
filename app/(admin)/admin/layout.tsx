import type { Metadata } from 'next'
import { fontClasses } from '@/lib/fonts'
import '../../globals.css'

export const metadata: Metadata = { title: 'Dashboard', robots: { index: false, follow: false } }

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontClasses} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
