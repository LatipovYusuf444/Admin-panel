export type FinanceTransactionType = 'income' | 'expense'

export type FinanceStatus = 'completed' | 'pending' | 'failed'

export type FinancePaymentMethod = 'cash' | 'card' | 'bank_transfer'

export type FinanceTransaction = {
  id: string
  number: string
  type: FinanceTransactionType
  category: string
  amount: number
  paymentMethod: FinancePaymentMethod
  date: string
  createdBy: string
  note: string
  status: FinanceStatus
}

export type FinanceFilters = {
  search: string
  type: 'all' | FinanceTransactionType
  status: 'all' | FinanceStatus
  paymentMethod: 'all' | FinancePaymentMethod
  dateRange: 'all' | 'today' | '7d' | '30d'
}

export type FinanceResponse = {
  transactions: FinanceTransaction[]
  cashflow: {
    income: number
    expense: number
    profit: number
    pendingPayments: number
  }
  pendingPayments: FinanceTransaction[]
}
