'use client'

import { useMemo, useState } from 'react'
import {
  cars,
  matchesBudgetFilter,
  matchesYearFilter,
  statusMeta,
  type CarStatus,
} from '@/lib/cars'
import { CarCard } from '@/components/car-card'

const ALL = 'Усі'

const brands = [ALL, 'Mercedes-Benz', 'Audi', 'BMW', 'Land Rover', 'Alfa Romeo']
const budgets = [
  ALL,
  'до $25 000',
  '$25 000 – $50 000',
  '$50 000 – $75 000',
  '$75 000 – $150 000',
  '$150 000+',
  'За запитом',
]
const years = [ALL, 'до 2019', '2020–2021', '2022+', '2024']
const bodies = [ALL, 'Позашляховик', 'Кросовер', 'Седан', 'Кабріолет']
const statuses: { value: CarStatus | typeof ALL; label: string }[] = [
  { value: ALL, label: ALL },
  { value: 'available', label: statusMeta.available.label },
]

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[]
  onChange: (v: string) => void
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border border-border bg-graphite px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent"
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-graphite">
            {o}
          </option>
        ))}
      </select>
    </div>
  )
}

export function CatalogFilters() {
  const [brand, setBrand] = useState(ALL)
  const [budget, setBudget] = useState(ALL)
  const [year, setYear] = useState(ALL)
  const [body, setBody] = useState(ALL)
  const [status, setStatus] = useState<string>(ALL)

  const filtered = useMemo(() => {
    return cars.filter((car) => {
      if (brand !== ALL && car.brand !== brand) return false
      if (year !== ALL && !matchesYearFilter(car.year, year)) return false
      if (body !== ALL && car.body !== body) return false
      if (status !== ALL && status === 'available') {
        if (car.status !== 'available' && car.status !== 'top') return false
      }
      if (budget !== ALL && !matchesBudgetFilter(car.priceNumber, budget)) return false
      return true
    })
  }, [brand, budget, year, body, status])

  const reset = () => {
    setBrand(ALL)
    setBudget(ALL)
    setYear(ALL)
    setBody(ALL)
    setStatus(ALL)
  }

  return (
    <div>
      <div className="grid gap-4 border border-border bg-background p-6 sm:grid-cols-2 lg:grid-cols-5">
        <Select label="Марка" value={brand} options={brands} onChange={setBrand} />
        <Select label="Бюджет" value={budget} options={budgets} onChange={setBudget} />
        <Select label="Рік" value={year} options={years} onChange={setYear} />
        <Select label="Тип кузова" value={body} options={bodies} onChange={setBody} />
        <Select
          label="Статус"
          value={status}
          options={statuses.map((s) => s.label)}
          onChange={(label) =>
            setStatus(statuses.find((s) => s.label === label)?.value ?? ALL)
          }
        />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Знайдено: <span className="text-accent">{filtered.length}</span>
        </p>
        <button
          type="button"
          onClick={reset}
          className="text-xs font-bold uppercase tracking-[0.16em] text-foreground transition-colors hover:text-accent"
        >
          Скинути фільтри
        </button>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      ) : (
        <div className="mt-8 border border-border bg-graphite p-16 text-center">
          <p className="text-lg font-bold uppercase tracking-tight">
            Авто за такими параметрами не знайдено
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Спробуй змінити фільтри або напиши менеджеру — підберемо під запит.
          </p>
        </div>
      )}
    </div>
  )
}
