import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'

export const metadata: Metadata = {
  title: 'Контакти — Grand The Auto 13',
  description: 'Звʼяжіться з GRAND THE AUTO 13 для підбору, викупу, обміну або перегляду авто.',
}

const contacts = [
  {
    number: '01',
    title: 'TELEGRAM',
    text: 'Каталог авто та швидкий звʼязок',
    action: 'ВІДКРИТИ TELEGRAM',
    href: 'https://t.me/grand_the_auto_13',
  },
  {
    number: '02',
    title: 'INSTAGRAM',
    text: 'Нові авто, огляди та актуальні пропозиції',
    action: 'ВІДКРИТИ INSTAGRAM',
    href: 'https://www.instagram.com/grand_the_auto13/',
  },
  {
    number: '03',
    title: 'ТЕЛЕФОН',
    text: 'Консультація по авто, підбору і іншим питанням',
    action: '+38 096 030 00 13',
    href: 'tel:+380960300013',
  },
  {
    number: '04',
    title: 'МАЙДАНЧИК',
    text: 'Перегляд авто за попередньою домовленістю',
    action: 'ПРОКЛАСТИ МАРШРУТ',
    href: 'https://maps.app.goo.gl/VXyXttwAqJuWz72r7',
  },
]

export default function KontaktyPage() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      <PageHero
        eyebrow="Контакти"
        title="Контакти"
        text="Напишіть нам — підберемо авто, відповімо по наявності або домовимось про перегляд на майданчику."
      />

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12">
            <p className="mb-6 text-sm font-black uppercase tracking-[0.32em] text-primary">
              ЗВʼЯЗОК
            </p>

            <h2 className="max-w-4xl text-4xl font-black uppercase leading-none tracking-tight text-foreground md:text-6xl">
              Як з нами звʼязатись
            </h2>
          </div>

          <div className="grid border border-border md:grid-cols-2 lg:grid-cols-4">
            {contacts.map((item) => (
              <Link
                key={item.number}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group min-h-[260px] border-border p-7 transition hover:bg-primary/10 md:border-r md:border-b lg:border-b-0"
              >
                <p className="mb-10 font-mono text-3xl font-black text-primary">
                  {item.number}
                </p>

                <h3 className="mb-5 text-xl font-black uppercase text-foreground">
                  {item.title}
                </h3>

                <p className="mb-8 text-muted-foreground">
                  {item.text}
                </p>

                <span className="text-xs font-black uppercase tracking-[0.22em] text-primary">
                  {item.action} →
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8 border border-border p-7 lg:flex lg:items-center lg:justify-between lg:p-10">
            <div>
              <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-primary">
                ЛОКАЦІЯ
              </p>

              <h3 className="mb-4 text-3xl font-black uppercase text-foreground md:text-4xl">
                Майданчик на Google Maps
              </h3>

              <p className="max-w-2xl text-muted-foreground">
                Перегляд авто проходить за попередньою домовленістю. Відкрийте маршрут у Google Maps, щоб зручно доїхати.
              </p>
            </div>

            <Link
              href="https://maps.app.goo.gl/VXyXttwAqJuWz72r7"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex bg-primary px-8 py-5 text-sm font-black uppercase tracking-[0.22em] text-background shadow-[0_0_32px_rgba(104,255,78,0.28)] transition hover:bg-foreground lg:mt-0"
            >
              Прокласти маршрут
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-background pb-16 lg:pb-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="border border-border p-7 lg:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="mb-6 text-sm font-black uppercase tracking-[0.32em] text-primary">
                  ЗАЯВКА
                </p>

                <h2 className="mb-6 text-4xl font-black uppercase leading-none text-foreground md:text-5xl">
                  Залишити запит
                </h2>

                <p className="text-muted-foreground">
                  Напишіть, що саме шукаєте: купівля, підбір, викуп або обмін.
                  Ми повернемось з варіантами.
                </p>
              </div>

              <form className="space-y-6">
                <FormInput label="ІМʼЯ" placeholder="Ваше імʼя" />
                <FormInput label="ТЕЛЕФОН" placeholder="+38 (___) ___ __ __" />
                <FormInput label="ЩО ЦІКАВИТЬ" placeholder="Підбір, викуп, обмін або конкретне авто" />

                <div>
                  <label className="mb-3 block text-xs font-black uppercase tracking-[0.25em] text-muted-foreground">
                    КОМЕНТАР
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Опишіть запит"
                    className="w-full resize-none border-0 border-b border-border bg-transparent px-0 py-4 text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary"
                  />
                </div>

                <button
                  type="button"
                  className="bg-primary px-8 py-5 text-sm font-black uppercase tracking-[0.22em] text-background shadow-[0_0_32px_rgba(104,255,78,0.28)] transition hover:bg-foreground"
                >
                  Надіслати
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}

function FormInput({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div>
      <label className="mb-3 block text-xs font-black uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </label>
      <input
        placeholder={placeholder}
        className="w-full border-0 border-b border-border bg-transparent px-0 py-4 text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary"
      />
    </div>
  )
}