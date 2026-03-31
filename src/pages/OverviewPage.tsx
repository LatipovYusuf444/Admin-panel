import { useMemo } from 'react'

import { ActivityPanel } from '../components/dashboard/ActivityPanel'
import { DetailCards } from '../components/dashboard/DetailCards'
import { PageHero } from '../components/dashboard/PageHero'
import { StatsGrid } from '../components/dashboard/StatsGrid'
import type { TranslationSchema } from '../types'

type OverviewPageProps = {
  translation: TranslationSchema
}

export function OverviewPage({ translation }: OverviewPageProps) {
  const stats = useMemo(
    () => [
      { label: translation.stats.revenue, value: '$48.2K', accent: 'from-cyan-400/55 to-blue-500/20' },
      { label: translation.stats.users, value: '186', accent: 'from-white/20 to-white/5' },
      { label: translation.stats.storage, value: '1.28 TB', accent: 'from-sky-400/45 to-indigo-500/15' },
      { label: translation.stats.security, value: '99.98%', accent: 'from-emerald-400/40 to-cyan-400/15' },
    ],
    [translation.stats.revenue, translation.stats.security, translation.stats.storage, translation.stats.users],
  )

  const detailCards = useMemo(
    () => [
      { title: translation.cards.activePlan, value: translation.cards.activePlanValue },
      { title: translation.cards.userLoad, value: translation.cards.userLoadValue },
      { title: translation.cards.payment, value: translation.cards.paymentValue },
      { title: translation.cards.security, value: translation.cards.securityValue },
    ],
    [
      translation.cards.activePlan,
      translation.cards.activePlanValue,
      translation.cards.payment,
      translation.cards.paymentValue,
      translation.cards.security,
      translation.cards.securityValue,
      translation.cards.userLoad,
      translation.cards.userLoadValue,
    ],
  )

  return (
    <>
      <PageHero
        badge={translation.interfaceBadge}
        title={translation.panelTitle}
        description={translation.pageDescriptions.overview}
      />
      <StatsGrid stats={stats} />
      <div className="mt-6 grid gap-4 lg:grid-cols-[1.25fr_0.95fr]">
        <ActivityPanel title={translation.activityTitle} items={translation.activity} />
        <DetailCards cards={detailCards} />
      </div>
    </>
  )
}
