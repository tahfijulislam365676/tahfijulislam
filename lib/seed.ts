import { randomUUID } from 'node:crypto'
import type { Schema } from './types'

const id = () => randomUUID()

export const defaults = (): Schema => ({
  profile: {
    name: { en: 'Md. Tahfijul Islam', bn: 'মোঃ তাহফিজুল ইসলাম' },
    title: { en: 'Full Stack Web Developer', bn: 'ফুল স্ট্যাক ওয়েব ডেভেলপার' },
    welcome: { en: 'Welcome to my portfolio', bn: 'আমার পোর্টফোলিওতে স্বাগতম' },
    tagline: {
      en: 'I turn ideas into practical digital solutions with clean, modern and responsive web applications.',
      bn: 'আমি পরিচ্ছন্ন, আধুনিক ও রেসপনসিভ ওয়েব অ্যাপ্লিকেশনের মাধ্যমে আইডিয়াকে বাস্তব ডিজিটাল সমাধানে রূপ দিই।',
    },
    roles: {
      en: ['Full Stack Web Developer', 'Responsive web applications', 'Clean and modern interfaces'],
      bn: ['ফুল স্ট্যাক ওয়েব ডেভেলপার', 'রেসপনসিভ ওয়েব অ্যাপ্লিকেশন', 'পরিচ্ছন্ন ও আধুনিক ইন্টারফেস'],
    },
    location: { en: 'Bangladesh', bn: 'বাংলাদেশ' },
    photo: '',
    available: true,
    email: 'tahfijulislam365676@gmail.com',
    phone: '+8801766724326',
    whatsapp: '+8801766724326',
    github: 'https://github.com/tahfijulislam365676',
    facebook: 'https://www.facebook.com/tahfijulislam.dev/',
    linkedin: 'https://www.linkedin.com/in/tahfijul-islam-004b0941a/',
  },
  about: [
    {
      id: id(), icon: 'graduation',
      title: { en: 'Status', bn: 'বর্তমান অবস্থা' },
      text: {
        en: "I'm a student and Full Stack Web Developer who enjoys learning, building and exploring technology. I turn ideas into practical digital solutions and keep improving how I design and develop web applications.",
        bn: 'আমি একজন শিক্ষার্থী ও ফুল স্ট্যাক ওয়েব ডেভেলপার। শেখা, তৈরি করা এবং প্রযুক্তি নিয়ে নতুন কিছু খুঁজে দেখা আমার পছন্দ। আমি আইডিয়াকে বাস্তব ডিজিটাল সমাধানে রূপ দিই এবং ওয়েব অ্যাপ্লিকেশনের ডিজাইন ও ডেভেলপমেন্ট আরও ভালো করার চেষ্টা করি।',
      },
    },
    {
      id: id(), icon: 'code',
      title: { en: 'Introduction', bn: 'পরিচয়' },
      text: {
        en: "For me, web development is more than writing code. It's a way to understand how technology works, solve real-world problems and build products people can actually use.",
        bn: 'আমার কাছে ওয়েব ডেভেলপমেন্ট শুধু কোড লেখা নয়। এটি প্রযুক্তি কীভাবে কাজ করে তা বোঝার, বাস্তব সমস্যার সমাধান করার এবং মানুষের সত্যিকারের কাজে লাগে এমন পণ্য তৈরির একটি মাধ্যম।',
      },
    },
    {
      id: id(), icon: 'bulb',
      title: { en: 'Development philosophy', bn: 'উন্নয়ন দর্শন' },
      text: {
        en: 'My vision goes beyond web development. I want to build my own technology ecosystem and create products across devices, programming languages, operating systems, AI and other areas.',
        bn: 'আমার লক্ষ্য ওয়েব ডেভেলপমেন্টের বাইরেও বিস্তৃত। আমি নিজের একটি প্রযুক্তি ইকোসিস্টেম গড়তে চাই এবং বিভিন্ন ডিভাইস, প্রোগ্রামিং ভাষা, অপারেটিং সিস্টেম, কৃত্রিম বুদ্ধিমত্তা ও অন্যান্য ক্ষেত্রে পণ্য তৈরি করতে চাই।',
      },
    },
    {
      id: id(), icon: 'target',
      title: { en: 'Long-term vision', bn: 'দীর্ঘমেয়াদি লক্ষ্য' },
      text: {
        en: "I'm focused on growing as a developer, strengthening my problem-solving and building a strong foundation for creating larger technology products in the future.",
        bn: 'আমি একজন ডেভেলপার হিসেবে নিজেকে গড়ে তোলা, সমস্যা সমাধানের দক্ষতা বাড়ানো এবং ভবিষ্যতে বড় প্রযুক্তি পণ্য তৈরির জন্য শক্ত ভিত্তি তৈরির দিকে মনোযোগ দিচ্ছি।',
      },
    },
  ],
  skills: [
    { id: id(), name: 'JavaScript', category: { en: 'Programming language', bn: 'প্রোগ্রামিং ভাষা' }, level: 'Intermediate', logo: '' },
    { id: id(), name: 'HTML', category: { en: 'Markup language', bn: 'মার্কআপ ভাষা' }, level: 'Advanced', logo: '' },
    { id: id(), name: 'CSS', category: { en: 'Styling language', bn: 'স্টাইলিং ভাষা' }, level: 'Advanced', logo: '' },
    { id: id(), name: 'PHP', category: { en: 'Programming language', bn: 'প্রোগ্রামিং ভাষা' }, level: 'Intermediate', logo: '' },
  ],
  projects: [
    {
      id: id(), status: 'Completed', tags: ['HTML', 'CSS', 'JavaScript'], image: '', liveUrl: '',
      githubUrl: 'https://github.com/tahfijulislam365676',
      title: { en: 'Todo Application', bn: 'টু-ডু অ্যাপ্লিকেশন' },
      description: {
        en: 'A responsive task manager for creating, editing and organizing daily tasks.',
        bn: 'প্রতিদিনের কাজ তৈরি, সম্পাদনা ও গুছিয়ে রাখার জন্য একটি রেসপনসিভ টাস্ক ম্যানেজার।',
      },
    },
    {
      id: id(), status: 'In progress', tags: ['HTML', 'CSS', 'PHP'], image: '', liveUrl: '',
      githubUrl: 'https://github.com/tahfijulislam365676',
      title: { en: 'E-commerce Website', bn: 'ই-কমার্স ওয়েবসাইট' },
      description: {
        en: 'A modern online store for browsing products and managing purchases.',
        bn: 'পণ্য দেখা ও ক্রয় ব্যবস্থাপনার জন্য একটি আধুনিক অনলাইন স্টোর।',
      },
    },
    {
      id: id(), status: 'Completed', tags: ['Next.js', 'TypeScript', 'Tailwind'], image: '', liveUrl: 'https://tahfijulislam.com',
      githubUrl: 'https://github.com/tahfijulislam365676',
      title: { en: 'Portfolio Website', bn: 'পোর্টফোলিও ওয়েবসাইট' },
      description: {
        en: 'A bilingual portfolio showcasing skills, projects and experience, with a private dashboard for managing content.',
        bn: 'দক্ষতা, প্রজেক্ট ও অভিজ্ঞতা তুলে ধরার জন্য দ্বিভাষিক পোর্টফোলিও, কনটেন্ট পরিচালনার জন্য আলাদা ড্যাশবোর্ডসহ।',
      },
    },
  ],
  experience: [
    {
      id: id(), current: true, tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      period: { en: 'January 2026 to present', bn: 'জানুয়ারি ২০২৬ থেকে বর্তমান' },
      title: { en: 'Full Stack Web Developer', bn: 'ফুল স্ট্যাক ওয়েব ডেভেলপার' },
      company: { en: 'Self-employed / Personal development', bn: 'স্বনিয়োজিত / ব্যক্তিগত উন্নয়ন' },
      description: {
        en: 'Building responsive web applications, improving development skills and turning ideas into practical digital solutions.',
        bn: 'রেসপনসিভ ওয়েব অ্যাপ্লিকেশন তৈরি, ডেভেলপমেন্ট দক্ষতা উন্নয়ন এবং আইডিয়াকে বাস্তব ডিজিটাল সমাধানে রূপ দেওয়া।',
      },
      points: {
        en: ['Developing responsive web applications.', 'Building user-friendly, modern interfaces.', 'Improving problem-solving skills.'],
        bn: ['রেসপনসিভ ওয়েব অ্যাপ্লিকেশন ডেভেলপ করা।', 'ব্যবহারবান্ধব ও আধুনিক ইন্টারফেস তৈরি করা।', 'সমস্যা সমাধানের দক্ষতা উন্নত করা।'],
      },
    },
    {
      id: id(), current: false, tags: [],
      period: { en: '2025 to 2026', bn: '২০২৫ থেকে ২০২৬' },
      title: { en: 'Web Developer', bn: 'ওয়েব ডেভেলপার' },
      company: { en: 'Personal projects', bn: 'ব্যক্তিগত প্রজেক্ট' },
      description: {
        en: 'Built personal web projects to gain practical experience in frontend and backend development.',
        bn: 'ফ্রন্টএন্ড ও ব্যাকএন্ড ডেভেলপমেন্টে হাতেকলমে অভিজ্ঞতা পেতে ব্যক্তিগত ওয়েব প্রজেক্ট তৈরি করেছি।',
      },
      points: { en: [], bn: [] },
    },
  ],
  services: [
    {
      id: id(), icon: 'code', color: 'sky',
      title: { en: 'Website development', bn: 'ওয়েবসাইট ডেভেলপমেন্ট' },
      description: { en: 'Modern, responsive websites for businesses, individuals and personal brands.', bn: 'ব্যবসা, ব্যক্তি ও পার্সোনাল ব্র্যান্ডের জন্য আধুনিক ও রেসপনসিভ ওয়েবসাইট।' },
      points: { en: ['Responsive design', 'Modern UI', 'Performance focused'], bn: ['রেসপনসিভ ডিজাইন', 'আধুনিক ইউআই', 'পারফরম্যান্স-কেন্দ্রিক'] },
    },
    {
      id: id(), icon: 'window', color: 'indigo',
      title: { en: 'Web application', bn: 'ওয়েব অ্যাপ্লিকেশন' },
      description: { en: 'Interactive, scalable web apps designed to solve real-world problems.', bn: 'বাস্তব সমস্যার সমাধানে তৈরি ইন্টারঅ্যাকটিভ ও স্কেলযোগ্য ওয়েব অ্যাপ।' },
      points: { en: ['Interactive interface', 'Dynamic features', 'Scalable structure'], bn: ['ইন্টারঅ্যাকটিভ ইন্টারফেস', 'ডাইনামিক ফিচার', 'স্কেলযোগ্য কাঠামো'] },
    },
    {
      id: id(), icon: 'monitor', color: 'cyan',
      title: { en: 'Landing page development', bn: 'ল্যান্ডিং পেজ ডেভেলপমেন্ট' },
      description: { en: 'Clean, focused pages that present your product or service clearly.', bn: 'আপনার পণ্য বা সেবা স্পষ্টভাবে তুলে ধরে এমন পরিচ্ছন্ন ও লক্ষ্যভিত্তিক পেজ।' },
      points: { en: ['Responsive layout', 'Modern design', 'Conversion focused'], bn: ['রেসপনসিভ লেআউট', 'আধুনিক ডিজাইন', 'কনভার্সন-কেন্দ্রিক'] },
    },
    {
      id: id(), icon: 'cart', color: 'emerald',
      title: { en: 'E-commerce development', bn: 'ই-কমার্স ডেভেলপমেন্ট' },
      description: { en: 'Online stores with product management and smooth shopping experiences.', bn: 'পণ্য ব্যবস্থাপনা ও সহজ কেনাকাটার অভিজ্ঞতাসহ অনলাইন স্টোর।' },
      points: { en: ['Product management', 'Cart and checkout', 'Order handling'], bn: ['পণ্য ব্যবস্থাপনা', 'কার্ট ও চেকআউট', 'অর্ডার ব্যবস্থাপনা'] },
    },
    {
      id: id(), icon: 'wrench', color: 'orange',
      title: { en: 'Website maintenance', bn: 'ওয়েবসাইট রক্ষণাবেক্ষণ' },
      description: { en: 'Keeping existing websites updated, secure and running smoothly.', bn: 'বিদ্যমান ওয়েবসাইট হালনাগাদ, নিরাপদ ও সচল রাখা।' },
      points: { en: ['Bug fixing', 'Updates', 'Improvements'], bn: ['বাগ সমাধান', 'হালনাগাদ', 'উন্নয়ন'] },
    },
    {
      id: id(), icon: 'database', color: 'pink',
      title: { en: 'API and backend development', bn: 'এপিআই ও ব্যাকএন্ড ডেভেলপমেন্ট' },
      description: { en: 'Backend systems and APIs that connect your app to reliable data.', bn: 'আপনার অ্যাপকে নির্ভরযোগ্য ডেটার সঙ্গে যুক্ত করার ব্যাকএন্ড সিস্টেম ও এপিআই।' },
      points: { en: ['REST API', 'Authentication', 'Database design'], bn: ['REST এপিআই', 'অথেনটিকেশন', 'ডেটাবেস ডিজাইন'] },
    },
  ],
  resumes: [],
  messages: [],
  users: [],
})
