import { useEffect } from 'react'
import { useMemo, useState } from 'react'

import { DashboardShell } from './components/layout/DashboardShell'
import { useAdminSession } from './hooks/useAdminSession'
import { navigate, usePathname } from './hooks/usePathname'
import { translations } from './i18n/translations'
import { BillingPage } from './pages/BillingPage'
import { FinancePage } from './modules/finance/pages/FinancePage'
import { LoginPage } from './pages/LoginPage'
import { ProductsPage } from './modules/products/pages/ProductsPage'
import { ReportsPage } from './modules/reports/pages/ReportsPage'
import { SalesPage } from './modules/sales/pages/SalesPage'
import { SettingsPage } from './modules/settings/pages/SettingsPage'
import { WarehousePage } from './modules/warehouse/pages/WarehousePage'
import { OverviewPage } from './pages/OverviewPage'
import { SecurityPage } from './pages/SecurityPage'
import { UsersPage } from './pages/UsersPage'
import type { InvoiceRecord, SectionId, SecurityItem, SubscriptionPlan, UserRecord } from './types'

const sectionByPath: Record<string, SectionId> = {
  '/overview': 'overview',
  '/users': 'users',
  '/products': 'products',
  '/warehouse': 'warehouse',
  '/sales': 'sales',
  '/finance': 'finance',
  '/reports': 'reports',
  '/settings': 'settings',
  '/billing': 'billing',
  '/security': 'security',
}

export function AppRouter() {
  const pathname = usePathname()
  const { isAuthenticated, language, setLanguage, signIn, signOut } = useAdminSession()
  const translation = translations[language]
  const activeSection = sectionByPath[pathname] ?? 'overview'
  const [headerActionOpen, setHeaderActionOpen] = useState<'none' | 'notifications' | 'settings'>('none')
  const [subscriptionPlan, setSubscriptionPlan] = useState<SubscriptionPlan>('standard')
  const [userQuery, setUserQuery] = useState('')
  const [pageSize, setPageSize] = useState(5)
  const [page, setPage] = useState(1)
  const [storageUsed, setStorageUsed] = useState(1288)
  const [userLimit, setUserLimit] = useState(10)
  const [invoices, setInvoices] = useState<InvoiceRecord[]>([
    { id: 1, code: 'INV-2041', client: 'Anvar Rustamov', amount: '$620', status: 'paid', selected: false },
    { id: 2, code: 'INV-2042', client: 'Timur Sadjiyev', amount: '$410', status: 'pending', selected: true },
    { id: 3, code: 'INV-2043', client: 'Shahoga Mutabor', amount: '$520', status: 'processing', selected: false },
  ])
  const [securityItems, setSecurityItems] = useState<SecurityItem[]>([
    { id: 1, label: 'Ikki bosqichli himoya', description: 'Admin kirishida 2FA ishlaydi', enabled: true },
    { id: 2, label: 'Yangi qurilmalarni tekshirish', description: 'Noma’lum qurilma alohida tasdiqlanadi', enabled: true },
    { id: 3, label: 'API sessiyani cheklash', description: 'Eski sessiyalar avtomatik yopiladi', enabled: false },
  ])
  const [users, setUsers] = useState<UserRecord[]>([
    { id: 1, email: 'anvar@example.com', name: 'Anvar Rustamov', role: 'Admin', active: true },
    { id: 2, email: 'timur@example.com', name: 'Sadjiyev Timur', role: 'Admin', active: true },
    { id: 3, email: 'shahoga@example.com', name: 'Shahoga Mutabor', role: 'Admin', active: true },
    { id: 4, email: 'oybek@example.com', name: 'Musayev Oybek', role: 'Admin', active: true },
    { id: 5, email: 'vali@example.com', name: 'Akramov Vali', role: 'Hisob Admin', active: false },
    { id: 6, email: 'sarvar@example.com', name: 'Sarvar Islomov', role: 'Operator', active: true },
    { id: 7, email: 'aziza@example.com', name: 'Aziza Otabek', role: 'Moderator', active: false },
  ])

  const filteredUsers = useMemo(() => {
    const normalized = userQuery.trim().toLowerCase()
    if (!normalized) return users
    return users.filter((user) =>
      `${user.email} ${user.name} ${user.role}`.toLowerCase().includes(normalized),
    )
  }, [userQuery, users])

  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * pageSize
    return filteredUsers.slice(start, start + pageSize)
  }, [filteredUsers, page, pageSize])

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize))

  useEffect(() => {
    if (!isAuthenticated && pathname !== '/login') {
      navigate('/login', true)
      return
    }

    if (isAuthenticated && pathname === '/login') {
      navigate('/users', true)
    }
  }, [isAuthenticated, pathname])

  useEffect(() => {
    setPage(1)
  }, [userQuery, pageSize])

  if (!isAuthenticated) {
    return (
      <LoginPage
        language={language}
        onLanguageChange={setLanguage}
        onSubmit={(login, password, remember) => {
          const success = signIn(login, password, remember)
          if (success) {
            navigate('/users')
          }
          return success
        }}
        translation={translation}
      />
    )
  }

  return (
    <DashboardShell
      language={language}
      onLanguageChange={setLanguage}
      onSignOut={() => {
        signOut()
        navigate('/login')
      }}
      translation={translation}
      activeSection={activeSection}
      headerActionOpen={headerActionOpen}
      onToggleHeaderAction={(action) =>
        setHeaderActionOpen((current) => (current === action ? 'none' : action))
      }
      notificationsCount={users.filter((user) => !user.active).length}
    >
      {activeSection === 'overview' ? <OverviewPage translation={translation} /> : null}
      {activeSection === 'users' ? (
        <UsersPage
          translation={translation}
          users={paginatedUsers}
          userQuery={userQuery}
          onUserQueryChange={setUserQuery}
          onToggleUser={(id) =>
            setUsers((current) =>
              current.map((user) => (user.id === id ? { ...user, active: !user.active } : user)),
            )
          }
          page={page}
          totalItems={filteredUsers.length}
          pageSize={pageSize}
          totalPages={totalPages}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
          subscriptionPlan={subscriptionPlan}
          storageUsed={storageUsed}
          userLimit={userLimit}
          onSubscriptionAction={(action) => {
            if (action === 'upgrade') {
              setSubscriptionPlan('upgraded')
              setUserLimit(14)
              setStorageUsed((value) => value + 420)
            }
            if (action === 'downgrade') {
              setSubscriptionPlan('reduced')
              setUserLimit(8)
            }
            if (action === 'cancel') {
              setSubscriptionPlan('cancelled')
            }
            if (action === 'reset') {
              setSubscriptionPlan('standard')
              setUserLimit(10)
              setStorageUsed(1288)
            }
          }}
        />
      ) : null}
      {activeSection === 'products' ? <ProductsPage /> : null}
      {activeSection === 'warehouse' ? <WarehousePage /> : null}
      {activeSection === 'sales' ? <SalesPage /> : null}
      {activeSection === 'finance' ? <FinancePage /> : null}
      {activeSection === 'reports' ? <ReportsPage /> : null}
      {activeSection === 'settings' ? <SettingsPage /> : null}
      {activeSection === 'billing' ? (
        <BillingPage
          translation={translation}
          invoices={invoices}
          onToggleInvoice={(id) =>
            setInvoices((current) =>
              current.map((invoice) => (invoice.id === id ? { ...invoice, selected: !invoice.selected } : invoice)),
            )
          }
          onStatusCycle={(id) =>
            setInvoices((current) =>
              current.map((invoice) => {
                if (invoice.id !== id) return invoice
                const nextStatus =
                  invoice.status === 'paid' ? 'pending' : invoice.status === 'pending' ? 'processing' : 'paid'
                return { ...invoice, status: nextStatus }
              }),
            )
          }
          subscriptionPlan={subscriptionPlan}
        />
      ) : null}
      {activeSection === 'security' ? (
        <SecurityPage
          translation={translation}
          items={securityItems}
          onToggleItem={(id) =>
            setSecurityItems((current) =>
              current.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item)),
            )
          }
        />
      ) : null}
    </DashboardShell>
  )
}
