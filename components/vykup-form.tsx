'use client'

import { Field } from '@/components/field'

export function VykupForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="border border-border bg-graphite p-8 lg:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="brand" label="Марка" placeholder="BMW" />
        <Field id="model" label="Модель" placeholder="X5" />
        <Field id="year" label="Рік" placeholder="2021" />
        <Field id="mileage" label="Пробіг" placeholder="65 000 км" />
      </div>
      <div className="mt-6 grid gap-6">
        <Field id="condition" label="Стан" placeholder="Технічний стан, ДТП, особливості…" textarea />
        <Field id="contact" label="Контакт" placeholder="+380 / @username" />
      </div>
      <button
        type="submit"
        className="glow-accent mt-10 w-full bg-accent px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-accent-hover"
      >
        Отримати оцінку
      </button>
    </form>
  )
}
