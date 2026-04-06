import { DashboardPage } from '../modules/dashboard/pages/DashboardPage'
import type { TranslationSchema } from '../types'

type OverviewPageProps = {
  translation: TranslationSchema
}

export function OverviewPage({ translation }: OverviewPageProps) {
  void translation
  return <DashboardPage />
}
