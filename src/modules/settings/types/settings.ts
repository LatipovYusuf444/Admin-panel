export type CompanySettings = {
  companyName: string
  companyPhone: string
  companyAddress: string
  companyLogo: string
}

export type FinanceSettings = {
  currency: 'UZS' | 'USD' | 'EUR'
  taxPercent: string
  includeVat: boolean
}

export type NotificationSettings = {
  emailAlerts: boolean
  smsAlerts: boolean
  telegramAlerts: boolean
  lowStockAlerts: boolean
}

export type PrinterSettings = {
  printerName: string
  receiptFooter: string
  autoPrintReceipt: boolean
}

export type IntegrationSettings = {
  telegramBot: string
  smsProvider: string
  accountingSync: string
}

export type ErpSettings = {
  company: CompanySettings
  finance: FinanceSettings
  notifications: NotificationSettings
  printer: PrinterSettings
  integrations: IntegrationSettings
}
