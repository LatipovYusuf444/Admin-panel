import type { FinanceFilters, FinanceResponse, FinanceTransaction } from '../types'

const RESPONSE_DELAY = 280

const transactionsSeed: FinanceTransaction[] = [
  {
    id: 'F-1001',
    number: 'TRX-2401',
    type: 'income',
    category: 'Savdo tushumi',
    amount: 3250000,
    paymentMethod: 'card',
    date: '2026-04-06T09:20:00.000Z',
    createdBy: 'Anvar Rustamov',
    note: 'ORD-2401 buyurtma to‘lovi',
    status: 'completed',
  },
  {
    id: 'F-1002',
    number: 'TRX-2402',
    type: 'expense',
    category: 'Logistika',
    amount: 540000,
    paymentMethod: 'bank_transfer',
    date: '2026-04-06T11:10:00.000Z',
    createdBy: 'Sarvar Islomov',
    note: 'Yetkazib berish xarajati',
    status: 'completed',
  },
  {
    id: 'F-1003',
    number: 'TRX-2403',
    type: 'income',
    category: 'Savdo tushumi',
    amount: 1415000,
    paymentMethod: 'bank_transfer',
    date: '2026-04-05T15:00:00.000Z',
    createdBy: 'Dilfuza Ergasheva',
    note: 'Qisman to‘lov qabul qilindi',
    status: 'pending',
  },
  {
    id: 'F-1004',
    number: 'TRX-2404',
    type: 'expense',
    category: 'Maosh',
    amount: 1800000,
    paymentMethod: 'card',
    date: '2026-04-04T10:30:00.000Z',
    createdBy: 'Hisob Admin',
    note: 'Oylik maosh to‘lovi',
    status: 'completed',
  },
  {
    id: 'F-1005',
    number: 'TRX-2405',
    type: 'income',
    category: 'Abonent to‘lovi',
    amount: 980000,
    paymentMethod: 'cash',
    date: '2026-04-03T14:40:00.000Z',
    createdBy: 'Aziza Otabek',
    note: 'Naqd tushum',
    status: 'completed',
  },
  {
    id: 'F-1006',
    number: 'TRX-2406',
    type: 'expense',
    category: 'Ombor xarajati',
    amount: 670000,
    paymentMethod: 'bank_transfer',
    date: '2026-04-02T16:05:00.000Z',
    createdBy: 'Ombor Admin',
    note: 'Yangi qadoqlash materiallari',
    status: 'pending',
  },
]

export function getFinanceTransactionsSnapshot() {
  return transactionsSeed
}

function withDelay<T>(value: T) {
  return new Promise<T>((resolve) => {
    window.setTimeout(() => resolve(value), RESPONSE_DELAY)
  })
}

function matchesDateRange(date: string, range: FinanceFilters['dateRange']) {
  if (range === 'all') return true

  const now = new Date('2026-04-06T23:59:59.000Z').getTime()
  const transactionTime = new Date(date).getTime()
  const diffDays = (now - transactionTime) / (1000 * 60 * 60 * 24)

  if (range === 'today') return diffDays <= 1
  if (range === '7d') return diffDays <= 7
  return diffDays <= 30
}

export async function fetchFinanceData(filters: FinanceFilters): Promise<FinanceResponse> {
  const query = filters.search.trim().toLowerCase()

  const transactions = transactionsSeed.filter((item) => {
    const matchesSearch =
      query.length === 0 ||
      `${item.number} ${item.category} ${item.note} ${item.createdBy}`.toLowerCase().includes(query)

    const matchesType = filters.type === 'all' || item.type === filters.type
    const matchesStatus = filters.status === 'all' || item.status === filters.status
    const matchesMethod = filters.paymentMethod === 'all' || item.paymentMethod === filters.paymentMethod
    const matchesRange = matchesDateRange(item.date, filters.dateRange)

    return matchesSearch && matchesType && matchesStatus && matchesMethod && matchesRange
  })

  const income = transactionsSeed
    .filter((item) => item.type === 'income' && item.status !== 'failed')
    .reduce((sum, item) => sum + item.amount, 0)
  const expense = transactionsSeed
    .filter((item) => item.type === 'expense' && item.status !== 'failed')
    .reduce((sum, item) => sum + item.amount, 0)
  const pendingPayments = transactionsSeed
    .filter((item) => item.status === 'pending')
    .reduce((sum, item) => sum + item.amount, 0)

  return withDelay({
    transactions: transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    cashflow: {
      income,
      expense,
      profit: income - expense,
      pendingPayments,
    },
    pendingPayments: transactionsSeed.filter((item) => item.status === 'pending'),
  })
}
