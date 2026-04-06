export type Language = 'uz' | 'ru' | 'en'

export type SectionId = 'overview' | 'users' | 'products' | 'warehouse' | 'sales' | 'finance' | 'reports' | 'settings' | 'billing' | 'security'

export type AdminAccount = {
  email: string
  username: string
  name: string
  password: string
}

export type SubscriptionPlan = 'standard' | 'upgraded' | 'reduced' | 'cancelled'

export type UserRecord = {
  id: number
  email: string
  name: string
  role: string
  active: boolean
}

export type InvoiceRecord = {
  id: number
  code: string
  client: string
  amount: string
  status: 'paid' | 'pending' | 'processing'
  selected: boolean
}

export type SecurityItem = {
  id: number
  label: string
  description: string
  enabled: boolean
}

export type TranslationSchema = {
  brand: string
  interfaceBadge: string
  loginTitle: string
  loginSubtitle: string
  loginCaption: string
  loginHeading: string
  welcomeBack: string
  welcomeHint: string
  loginLabel: string
  loginPlaceholder: string
  passwordLabel: string
  passwordPlaceholder: string
  forgotPassword: string
  remember: string
  submit: string
  submitCaption: string
  noAccount: string
  signUp: string
  primaryOption: string
  secondaryOption: string
  securityNote: string
  invalidCredentials: string
  showPassword: string
  hidePassword: string
  welcome: string
  panelTitle: string
  panelSubtitle: string
  signedInAs: string
  signOut: string
  sections: Record<string, string>
  stats: {
    revenue: string
    users: string
    storage: string
    security: string
  }
  cards: {
    activePlan: string
    activePlanValue: string
    userLoad: string
    userLoadValue: string
    payment: string
    paymentValue: string
    security: string
    securityValue: string
  }
  activityTitle: string
  activity: string[]
  pageLabels: Record<string, string>
  pageDescriptions: Record<string, string>
  usersPage: {
    admins: string
    activeNow: string
    pendingAccess: string
  }
  billingPage: {
    monthlyPlan: string
    annualPlan: string
    invoices: string
  }
  securityPage: {
    lastAudit: string
    sessions: string
    shield: string
  }
}
