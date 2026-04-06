import { CashflowSummary } from '../components/CashflowSummary'
import { FinanceCards } from '../components/FinanceCards'
import { FinanceLoading } from '../components/FinanceLoading'
import { FinanceState } from '../components/FinanceState'
import { FinanceToolbar } from '../components/FinanceToolbar'
import { PendingPaymentsSection } from '../components/PendingPaymentsSection'
import { TransactionsTable } from '../components/TransactionsTable'
import { useFinance } from '../hooks/useFinance'
import { FinanceHeader } from '../sections/FinanceHeader'

export function FinancePage() {
  const {
    filters,
    transactions,
    pendingPayments,
    cashflow,
    metrics,
    loading,
    error,
    updateFilters,
    reload,
  } = useFinance()

  if (loading) {
    return <FinanceLoading />
  }

  if (error) {
    return (
      <FinanceState
        variant="error"
        title="Moliya bo'limi yuklanmadi"
        description={error}
        actionLabel="Qayta urinish"
        onAction={reload}
      />
    )
  }

  return (
    <div className="space-y-6">
      <FinanceHeader onRefresh={reload} />
      <FinanceCards metrics={metrics} />
      <FinanceToolbar filters={filters} onFiltersChange={updateFilters} />

      {transactions.length === 0 ? (
        <FinanceState
          variant="empty"
          title="Transaction topilmadi"
          description="Hozirgi filter yoki qidiruv bo‘yicha finance yozuvlari topilmadi. Filtrlarni qayta tekshirib ko‘ring."
          actionLabel="Qayta yuklash"
          onAction={reload}
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_380px]">
          <div className="space-y-5">
            <TransactionsTable items={transactions} />
          </div>

          <div className="space-y-5">
            <CashflowSummary income={cashflow.income} expense={cashflow.expense} profit={cashflow.profit} />
            <PendingPaymentsSection items={pendingPayments} />
          </div>
        </div>
      )}
    </div>
  )
}
