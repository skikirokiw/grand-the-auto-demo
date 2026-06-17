import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { PidbirForm } from '@/components/pidbir-form'

export const metadata: Metadata = {
  title: 'Індивідуальний підбір авто — Grand The Auto 13',
  description: 'Опишіть бюджет і бажання — ми знайдемо авто, які мають сенс.',
}

const points = [
  'Підбір під реальний бюджет',
  'Перевірка історії та стану',
  'Доставка з ЄС за потреби',
  'Супровід до отримання ключів',
]

export default function PidbirPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <PageHero
        eyebrow="Підбір авто"
        title="Індивідуальний підбір авто"
        text="Опишіть бюджет і бажання — ми знайдемо варіанти, які мають сенс."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div className="flex flex-col justify-center">
            <h2 className="text-balance text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
              Як це працює
            </h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
              Залишаєш запит — ми підбираємо релевантні машини, перевіряємо кожну і показуємо тільки
              те, що варто дивитись.
            </p>
            <ul className="mt-8 flex flex-col gap-4">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 bg-accent" />
                  <span className="text-sm font-semibold uppercase tracking-[0.12em] text-foreground/90">
                    {p}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <PidbirForm />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
