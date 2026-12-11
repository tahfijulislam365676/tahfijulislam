import { notFound } from 'next/navigation'
import { Background } from '@/components/Background'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { About, Contact, ExperienceSection, Projects, ResumeSection, Services, Skills } from '@/components/Sections'
import { Footer } from '@/components/Footer'
import { getPublic } from '@/lib/db'
import { dictionary, isLocale, tr } from '@/lib/i18n'

export const dynamic = 'force-dynamic'
const SITE_URL = process.env.SITE_URL || 'https://tahfijulislam.com'

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const data = await getPublic()
  const dict = dictionary[lang]
  const p = data.profile
  const abs = (u: string) => (u.startsWith('http') ? u : `${SITE_URL}${u}`)
  const pageUrl = `${SITE_URL}/${lang}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: tr(p.name, lang),
        alternateName: lang === 'bn' ? p.name.en : p.name.bn,
        jobTitle: tr(p.title, lang),
        description: tr(p.tagline, lang),
        url: SITE_URL,
        image: abs(p.photo || '/tahfijul.png'),
        email: p.email || undefined,
        telephone: p.phone || undefined,
        homeLocation: tr(p.location, lang) ? { '@type': 'Place', name: tr(p.location, lang) } : undefined,
        knowsAbout: data.skills.map((s) => s.name),
        knowsLanguage: ['en', 'bn'],
        sameAs: [p.github, p.facebook, p.linkedin].filter(Boolean),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: tr(p.name, lang),
        inLanguage: ['en', 'bn'],
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#profile`,
        url: pageUrl,
        inLanguage: lang,
        name: `${tr(p.name, lang)} | ${tr(p.title, lang)}`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
      },
    ],
  }
  return (
    <div className="page-bg min-h-screen">
      <Background />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <div className="relative z-10">
        <Header lang={lang} dict={dict} name={tr(p.name, lang)} />
        <main>
          <Hero lang={lang} dict={dict} profile={p} skills={data.skills.map((s) => s.name)} hasResume={data.resumes.length > 0} />
          <About lang={lang} dict={dict} items={data.about} />
          <Skills lang={lang} dict={dict} items={data.skills} />
          <Projects lang={lang} dict={dict} items={data.projects} />
          <ExperienceSection lang={lang} dict={dict} items={data.experience} />
          <Services lang={lang} dict={dict} items={data.services} />
          <ResumeSection lang={lang} dict={dict} items={data.resumes} />
          <Contact lang={lang} dict={dict} profile={p} />
        </main>
        <Footer lang={lang} dict={dict} name={tr(p.name, lang)} />
      </div>
    </div>
  )
}
