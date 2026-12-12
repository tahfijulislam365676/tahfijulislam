import { NextResponse, type NextRequest } from 'next/server'

/**
 * "/" shows the right language straight away.
 * English visitors (and Google, which sends no language) get the English page at "/" with no extra redirect, which is faster.
 * Visitors whose saved choice or browser language is Bangla are sent to /bn.
 * The canonical address of the English page stays /en (set in the page metadata).
 */
export function middleware(req: NextRequest) {
  const saved = req.cookies.get('lang')?.value
  let lang = saved === 'bn' || saved === 'en' ? saved : null
  if (!lang) {
    const first = (req.headers.get('accept-language') || '').split(',')[0].trim().toLowerCase()
    lang = first.startsWith('bn') ? 'bn' : 'en'
  }
  const url = req.nextUrl.clone()
  url.pathname = `/${lang}`
  const res = lang === 'en' ? NextResponse.rewrite(url) : NextResponse.redirect(url)
  res.headers.set('Vary', 'Cookie, Accept-Language')
  return res
}

export const config = { matcher: ['/'] }
