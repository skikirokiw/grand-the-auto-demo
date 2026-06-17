import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { CatalogFilters } from '@/components/catalog-filters'
import { ContactStrip } from '@/components/contact-strip'

export const metadata: Metadata = {
  title: 'Авто в наявності — Grand The Auto 13',
  description: 'Каталог авто в наявності та під замовлення. Фільтри за маркою, бюджетом, роком і кузовом.',
}

export default function CatalogPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <PageHero
        eyebrow="Каталог"
        title="Авто в наявності"
        text="Актуальні машини в наявності та під замовлення. Обери параметри — покажемо те, що варто дивитись."
      />
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <CatalogFilters />
        </div>
      </section>
      <ContactStrip />
      <SiteFooter />
    </main>
  )
}
