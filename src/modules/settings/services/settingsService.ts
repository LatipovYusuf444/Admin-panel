import type { ErpSettings } from '../types'

const STORAGE_KEY = 'erp-settings-module'
const RESPONSE_DELAY = 240

const seedSettings: ErpSettings = {
  company: {
    companyName: 'ServiceNO ERP',
    companyPhone: '+998 90 555 11 22',
    companyAddress: 'Toshkent shahar, Shayxontohur tumani',
    companyLogo: '',
  },
  finance: {
    currency: 'UZS',
    taxPercent: '12',
    includeVat: true,
  },
  notifications: {
    emailAlerts: true,
    smsAlerts: false,
    telegramAlerts: true,
    lowStockAlerts: true,
  },
  printer: {
    printerName: 'EPSON TM-T20III',
    receiptFooter: 'Xaridingiz uchun rahmat',
    autoPrintReceipt: true,
  },
  integrations: {
    telegramBot: 'Ulangan emas',
    smsProvider: 'Eskiz placeholder',
    accountingSync: '1C sync placeholder',
  },
}

function withDelay<T>(value: T) {
  return new Promise<T>((resolve) => {
    window.setTimeout(() => resolve(value), RESPONSE_DELAY)
  })
}

function readSettings() {
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (!stored) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedSettings))
    return seedSettings
  }

  try {
    return JSON.parse(stored) as ErpSettings
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedSettings))
    return seedSettings
  }
}

export async function fetchSettings(): Promise<ErpSettings> {
  return withDelay(readSettings())
}

export async function saveSettings(settings: ErpSettings): Promise<ErpSettings> {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  return withDelay(settings)
}
