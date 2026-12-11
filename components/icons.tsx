import {
  GraduationCap, Code2, Lightbulb, Target, AppWindow, Monitor, ShoppingCart,
  Wrench, Database, Rocket, Globe, Smartphone, Brain, Shield, Palette, Cpu,
  type LucideIcon,
} from 'lucide-react'

export const ICONS: Record<string, LucideIcon> = {
  graduation: GraduationCap, code: Code2, bulb: Lightbulb, target: Target,
  window: AppWindow, monitor: Monitor, cart: ShoppingCart, wrench: Wrench,
  database: Database, rocket: Rocket, globe: Globe, phone: Smartphone,
  brain: Brain, shield: Shield, palette: Palette, cpu: Cpu,
}
export const ICON_NAMES = Object.keys(ICONS)
export const Icon = ({ name, className }: { name: string; className?: string }) => {
  const C = ICONS[name] ?? Code2
  return <C className={className} aria-hidden="true" />
}

export const COLORS: Record<string, { box: string; text: string }> = {
  sky: { box: 'bg-sky-500/10 border-sky-500/25', text: 'text-sky-400' },
  indigo: { box: 'bg-indigo-500/10 border-indigo-500/25', text: 'text-indigo-400' },
  cyan: { box: 'bg-cyan-500/10 border-cyan-500/25', text: 'text-cyan-400' },
  emerald: { box: 'bg-emerald-500/10 border-emerald-500/25', text: 'text-emerald-400' },
  orange: { box: 'bg-orange-500/10 border-orange-500/25', text: 'text-orange-400' },
  pink: { box: 'bg-pink-500/10 border-pink-500/25', text: 'text-pink-400' },
  violet: { box: 'bg-violet-500/10 border-violet-500/25', text: 'text-violet-400' },
  amber: { box: 'bg-amber-500/10 border-amber-500/25', text: 'text-amber-400' },
}
export const COLOR_NAMES = Object.keys(COLORS)

type P = { size?: number; className?: string }
const svg = (size: number, className?: string) => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'currentColor', className, 'aria-hidden': true as const })

export const GithubIcon = ({ size = 18, className }: P) => (
  <svg {...svg(size, className)}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
)
export const FacebookIcon = ({ size = 18, className }: P) => (
  <svg {...svg(size, className)}>
    <path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.96.4-1.7 1.8-1.7h1.6V3.8c-.3 0-1.3-.1-2.4-.1-2.5 0-4.1 1.5-4.1 4.2v2.6H7.6v3.3h2.8V22h3.1Z" />
  </svg>
)
export const LinkedinIcon = ({ size = 18, className }: P) => (
  <svg {...svg(size, className)}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.8v1.57h.06c.53-1 1.82-2.07 3.75-2.07 4 0 4.74 2.63 4.74 6.05v5.95h-4v-5.28c0-1.26-.02-2.88-1.76-2.88-1.76 0-2.03 1.37-2.03 2.79v5.37h-4V9.75Z" />
  </svg>
)
export const WhatsappIcon = ({ size = 18, className }: P) => (
  <svg {...svg(size, className)}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 8.22 8.24c0 4.54-3.7 8.23-8.22 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.29Z" />
  </svg>
)
