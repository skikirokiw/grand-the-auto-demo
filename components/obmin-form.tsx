'use client'

import { Field } from '@/components/field'

export function ObminForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="border border-border bg-graphite p-8 lg:p-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-foreground">
            <span className="h-1.5 w-1.5 bg-accent" />
            Ваше авто
          </h3>
          <div className="mt-6 grid gap-6">
            <Field id="your-brand" label="Марка / модель" placeholder="BMW X5" />
            <Field id="your-year" label="Рік" placeholder="2020" />
            <Field id="your-mileage" label="Пробіг" placeholder="80 000 км" />
          </div>
        </div>
        <div className="lg:border-l lg:border-border lg:pl-10">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-accent">
            <span className="h-1.5 w-1.5 bg-accent" />
            Бажане авто
          </h3>
          <div className="mt-6 grid gap-6">
            <Field id="want-brand" label="Марка / модель" placeholder="Mercedes GLE" />
            <Field id="want-budget" label="Доплата / бюджет" placeholder="до $20 000" />
            <Field id="contact" label="Контакт" placeholder="+380 / @username" />
          </div>
        </div>
      </div>
      <button
        type="submit"
        className="glow-accent mt-10 w-full bg-accent px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-accent-hover"
      >
        Запропонувати обмін
      </button>
    </form>
  )
}
