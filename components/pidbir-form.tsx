'use client'

import { Field } from '@/components/field'

export function PidbirForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="border border-border bg-graphite p-8 lg:p-10"
    >
      <div className="grid gap-6">
        <Field id="name" label="Ім'я" placeholder="Олександр" />
        <Field id="contact" label="Telegram / телефон" placeholder="+380 / @username" />
        <Field id="budget" label="Бюджет" placeholder="$20 000 — $60 000" />
        <Field id="model" label="Марка / модель" placeholder="BMW, Mercedes, кросовер…" />
        <Field id="comment" label="Коментар" placeholder="Що важливо: пробіг, рік, колір, задача…" textarea />
      </div>
      <button
        type="submit"
        className="glow-accent mt-10 w-full bg-accent px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-accent-hover"
      >
        Отримати варіанти
      </button>
    </form>
  )
}
