import { NextResponse, type NextRequest } from 'next/server'

/** Send visitors from "/" to /en or /bn based on their saved choice or browser language. */
export function middleware(req: NextRequest) {
  const saved = req.cookies.get('lang')?.value
  let lang = saved === 'bn' || saved === 'en' ? saved : null
  if (!lang) {
    const first = (req.headers.get('accept-language') || '').split(',')[0].trim().toLowerCase()
    lang = first.startsWith('bn') ? 'bn' : 'en'
  }
  const url = req.nextUrl.clone()
  url.pathname = `/${lang}`
  return NextResponse.redirect(url)
}

export const config = { matcher: ['/'] }
