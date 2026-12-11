import type { L, Lang } from './types'

export const locales: Lang[] = ['en', 'bn']
export const defaultLocale: Lang = 'en'
export const isLocale = (v: string): v is Lang => v === 'en' || v === 'bn'

/** Pick the text for a language and fall back to the other one when empty. */
export const tr = (v: L | undefined, lang: Lang): string => (v ? v[lang] || v.en || v.bn || '' : '')
export const trList = (v: { en: string[]; bn: string[] } | undefined, lang: Lang): string[] => {
  if (!v) return []
  const a = v[lang]
  return a && a.length ? a : v[lang === 'en' ? 'bn' : 'en'] || []
}

export const numberFmt = (n: number, lang: Lang, opts?: Intl.NumberFormatOptions) =>
  new Intl.NumberFormat(lang === 'bn' ? 'bn-BD' : 'en-US', opts).format(n)

export const dateFmt = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'bn' ? 'bn-BD' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(iso))

export type D = {
  nav: { home: string; about: string; skills: string; projects: string; experience: string; services: string; resume: string; contact: string }
  switchTo: string
  switchLabel: string
  menu: string
  hero: { available: string; unavailable: string; viewProjects: string; resume: string; contactMe: string; location: string; status: string; scroll: string; imIam: string; findMe: string }
  about: { eyebrow: string; title: string; subtitle: string; empty: string }
  skills: { eyebrow: string; title: string; subtitle: string; empty: string; levels: Record<string, string> }
  projects: { eyebrow: string; title: string; subtitle: string; empty: string; live: string; code: string; noDemo: string; private: string; statuses: Record<string, string> }
  experience: { eyebrow: string; title: string; subtitle: string; empty: string; current: string }
  services: { eyebrow: string; title: string; subtitle: string; empty: string; cta: string }
  resume: { eyebrow: string; title: string; subtitle: string; empty: string; view: string; download: string }
  contact: {
    eyebrow: string; title: string; subtitle: string; name: string; email: string; subject: string; message: string
    send: string; sending: string; success: string; invalid: string; rate: string; network: string
    emailLabel: string; whatsapp: string; phone: string; location: string; social: string; formTitle: string
  }
  footer: { rights: string; built: string; top: string }
  notFound: { title: string; text: string; back: string }
}

export const dictionary: Record<Lang, D> = {
  en: {
    nav: { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Experience', services: 'Services', resume: 'Resume', contact: 'Contact' },
    switchTo: 'bn',
    switchLabel: 'বাংলা',
    menu: 'Menu',
    hero: { available: 'Available for work', unavailable: 'Currently busy', viewProjects: 'View projects', resume: 'Resume', contactMe: 'Contact me', location: 'Location', status: 'Status', scroll: 'Scroll', imIam: 'Hello, I am', findMe: 'Find me online' },
    about: { eyebrow: 'About me', title: 'Who I am', subtitle: 'A short look at what drives me as a developer.', empty: 'Nothing here yet.' },
    skills: {
      eyebrow: 'Skills', title: 'Technologies I work with', subtitle: 'Languages and tools I use to build things.', empty: 'No skills added yet.',
      levels: { Beginner: 'Beginner', Intermediate: 'Intermediate', Advanced: 'Advanced', Expert: 'Expert' },
    },
    projects: {
      eyebrow: 'Projects', title: "Things I've built", subtitle: 'A selection of my recent work.', empty: 'No projects added yet.',
      live: 'Live demo', code: 'GitHub', noDemo: 'No demo yet', private: 'Private',
      statuses: { Completed: 'Completed', 'In progress': 'In progress', Planned: 'Planned' },
    },
    experience: { eyebrow: 'Experience', title: 'My journey so far', subtitle: 'Where I have been learning and building.', empty: 'No experience added yet.', current: 'Current' },
    services: { eyebrow: 'Services', title: 'How I can help', subtitle: 'Solutions shaped around your goals.', empty: 'No services added yet.', cta: 'Discuss your project' },
    resume: { eyebrow: 'Resume', title: 'Download my resume', subtitle: 'A complete overview of my background in one document.', empty: 'The resume will be available soon.', view: 'View', download: 'Download' },
    contact: {
      eyebrow: 'Contact', title: "Let's work together", subtitle: 'Have a project or an idea? Send a message and I will reply soon.',
      name: 'Your name', email: 'Email address', subject: 'Subject', message: 'Message', send: 'Send message', sending: 'Sending...',
      success: 'Thank you. Your message has been sent.', invalid: 'Please fill in your name, a valid email and a message.',
      rate: 'Too many messages. Please try again later.', network: 'The message could not be sent. Please try again.',
      emailLabel: 'Email', whatsapp: 'WhatsApp', phone: 'Phone', location: 'Location', social: 'Find me online', formTitle: 'Send a message',
    },
    footer: { rights: 'All rights reserved.', built: 'Built with Next.js', top: 'Back to top' },
    notFound: { title: 'Page not found', text: 'The page you are looking for does not exist.', back: 'Go to home' },
  },
  bn: {
    nav: { home: 'হোম', about: 'পরিচিতি', skills: 'দক্ষতা', projects: 'প্রজেক্ট', experience: 'অভিজ্ঞতা', services: 'সেবা', resume: 'রিজিউমে', contact: 'যোগাযোগ' },
    switchTo: 'en',
    switchLabel: 'English',
    menu: 'মেনু',
    hero: { available: 'কাজের জন্য উপলব্ধ', unavailable: 'বর্তমানে ব্যস্ত', viewProjects: 'প্রজেক্ট দেখুন', resume: 'রিজিউমে', contactMe: 'যোগাযোগ করুন', location: 'অবস্থান', status: 'অবস্থা', scroll: 'নিচে দেখুন', imIam: 'হ্যালো, আমি', findMe: 'অনলাইনে আমাকে খুঁজুন' },
    about: { eyebrow: 'আমার সম্পর্কে', title: 'আমি কে', subtitle: 'একজন ডেভেলপার হিসেবে আমাকে যা এগিয়ে নেয়, তার সংক্ষিপ্ত পরিচয়।', empty: 'এখানে এখনো কিছু যোগ করা হয়নি।' },
    skills: {
      eyebrow: 'দক্ষতা', title: 'আমি যেসব প্রযুক্তিতে কাজ করি', subtitle: 'যেসব ভাষা ও টুল দিয়ে আমি কাজ তৈরি করি।', empty: 'এখনো কোনো দক্ষতা যোগ করা হয়নি।',
      levels: { Beginner: 'শিক্ষানবিস', Intermediate: 'মধ্যম', Advanced: 'উন্নত', Expert: 'বিশেষজ্ঞ' },
    },
    projects: {
      eyebrow: 'প্রজেক্ট', title: 'আমার তৈরি কাজ', subtitle: 'আমার সাম্প্রতিক কাজের একটি নির্বাচিত সংগ্রহ।', empty: 'এখনো কোনো প্রজেক্ট যোগ করা হয়নি।',
      live: 'লাইভ ডেমো', code: 'গিটহাব', noDemo: 'ডেমো নেই', private: 'প্রাইভেট',
      statuses: { Completed: 'সম্পন্ন', 'In progress': 'চলমান', Planned: 'পরিকল্পিত' },
    },
    experience: { eyebrow: 'অভিজ্ঞতা', title: 'এখন পর্যন্ত আমার পথচলা', subtitle: 'যেখানে আমি শিখেছি ও কাজ করেছি।', empty: 'এখনো কোনো অভিজ্ঞতা যোগ করা হয়নি।', current: 'বর্তমান' },
    services: { eyebrow: 'সেবা', title: 'আমি যেভাবে সহায়তা করতে পারি', subtitle: 'আপনার লক্ষ্য অনুযায়ী তৈরি সমাধান।', empty: 'এখনো কোনো সেবা যোগ করা হয়নি।', cta: 'আপনার প্রজেক্ট নিয়ে কথা বলুন' },
    resume: { eyebrow: 'রিজিউমে', title: 'আমার রিজিউমে ডাউনলোড করুন', subtitle: 'আমার পটভূমির পূর্ণ বিবরণ একটি ডকুমেন্টে।', empty: 'রিজিউমে শীঘ্রই পাওয়া যাবে।', view: 'দেখুন', download: 'ডাউনলোড' },
    contact: {
      eyebrow: 'যোগাযোগ', title: 'চলুন একসঙ্গে কাজ করি', subtitle: 'কোনো প্রজেক্ট বা আইডিয়া আছে? একটি বার্তা পাঠান, আমি দ্রুত উত্তর দেব।',
      name: 'আপনার নাম', email: 'ইমেইল ঠিকানা', subject: 'বিষয়', message: 'বার্তা', send: 'বার্তা পাঠান', sending: 'পাঠানো হচ্ছে...',
      success: 'ধন্যবাদ। আপনার বার্তা পাঠানো হয়েছে।', invalid: 'অনুগ্রহ করে আপনার নাম, সঠিক ইমেইল এবং বার্তা লিখুন।',
      rate: 'অনেকগুলো বার্তা পাঠানো হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।', network: 'বার্তা পাঠানো যায়নি। আবার চেষ্টা করুন।',
      emailLabel: 'ইমেইল', whatsapp: 'হোয়াটসঅ্যাপ', phone: 'ফোন', location: 'অবস্থান', social: 'অনলাইনে আমাকে খুঁজুন', formTitle: 'বার্তা পাঠান',
    },
    footer: { rights: 'সর্বস্বত্ব সংরক্ষিত।', built: 'নেক্সট.জেএস দিয়ে তৈরি', top: 'উপরে যান' },
    notFound: { title: 'পেজটি পাওয়া যায়নি', text: 'আপনি যে পেজটি খুঁজছেন সেটি নেই।', back: 'হোমে যান' },
  },
}
