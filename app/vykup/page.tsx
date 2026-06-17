import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { VykupForm } from '@/components/vykup-form'

export const metadata: Metadata = {
  title: 'Викуп авто — Grand The Auto 13',
  description: 'Оцінимо авто і запропонуємо чесну ціну без зайвого затягування.',
}

const steps = [
  { num: '01', text: 'Надсилаєш дані по авто' },
  { num: '02', text: 'Робимо оцінку' },
  { num: '03', text: 'Узгоджуємо ціну' },
  { num: '04', text: 'Швидко закриваємо угоду' },
]

export default function VykupPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <PageHero
        eyebrow="Викуп авто"
        title="Викуп авто"
        text="Оцінимо авто і запропонуємо чесну ціну без зайвого затягування."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div className="flex flex-col justify-center">
            <h2 className="text-balance text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
              Чесно і швидко
            </h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
              Без занижених цін і тижнів очікування. Кажемо реальну вартість і розраховуємось одразу.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-px border-t-2 border-accent/30 sm:grid-cols-4">
              {steps.map((s) => (
                <div key={s.num} className="relative pt-6 pr-4">
                  <span className="absolute left-0 top-0 h-0.5 w-10 bg-accent" />
                  <p className="font-mono text-3xl font-extrabold tabular-nums text-accent">
                    {s.num}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
          <VykupForm />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
