export type Lang = 'en' | 'bn'
export interface L { en: string; bn: string }
export interface LL { en: string[]; bn: string[] }

export interface Profile {
  name: L
  title: L
  welcome: L
  tagline: L
  roles: LL
  location: L
  photo: string
  available: boolean
  email: string
  phone: string
  whatsapp: string
  github: string
  facebook: string
  linkedin: string
}
export interface AboutItem { id: string; icon: string; title: L; text: L }
export interface Skill { id: string; name: string; category: L; level: string; logo: string }
export interface Project {
  id: string; title: L; description: L; status: string
  tags: string[]; image: string; liveUrl: string; githubUrl: string
}
export interface Experience {
  id: string; period: L; current: boolean; title: L; company: L
  description: L; points: LL; tags: string[]
}
export interface Service { id: string; icon: string; color: string; title: L; description: L; points: LL }
export interface Resume { id: string; label: string; lang: 'all' | Lang; file: string; originalName: string; size: number; createdAt: string }
export interface Message { id: string; name: string; email: string; subject: string; message: string; read: boolean; createdAt: string }
export type Role = 'owner' | 'editor'
export interface User { id: string; name: string; email: string; passwordHash: string; role: Role; createdAt: string }
export type PublicUser = Omit<User, 'passwordHash'>

export interface PublicData {
  profile: Profile
  about: AboutItem[]
  skills: Skill[]
  projects: Project[]
  experience: Experience[]
  services: Service[]
  resumes: Resume[]
}
export interface Schema extends PublicData {
  messages: Message[]
  users: User[]
}
export type CollectionKey = 'about' | 'skills' | 'projects' | 'experience' | 'services'
