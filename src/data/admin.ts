import type { AdminAccount, SectionId } from '../types'

export const adminAccount: AdminAccount = {
  email: 'admin@oursystem.uz',
  username: 'admin',
  name: 'Admin',
  password: 'yusuf',
}

export const dashboardSections: SectionId[] = ['overview', 'users', 'billing', 'security']

export const sessionStorageKeys = {
  language: 'oursystem-language',
  session: 'oursystem-session',
} as const
