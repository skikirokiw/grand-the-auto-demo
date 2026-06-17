import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { ObminForm } from '@/components/obmin-form'

export const metadata: Metadata = {
  title: 'Обмін авто — Grand The Auto 13',
  description: 'Хочеш оновити авто? Допоможемо обміняти або підібрати наступний варіант.',
}

export default function ObminPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <PageHero
        eyebrow="Обмін авто"
        title="Обмін авто"
        text="Хочеш оновити авто? Допоможемо обміняти або підібрати наступний варіант."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <ObminForm />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
