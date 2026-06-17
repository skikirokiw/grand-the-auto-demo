import { type Car, statusMeta } from '@/lib/cars'

export function CarCard({ car }: { car: Car }) {
  const status = statusMeta[car.status]
  return (
    <article className="group relative flex flex-col bg-graphite transition-colors hover:bg-surface">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={car.image || '/placeholder.svg'}
          alt={car.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-transparent transition-all duration-300 group-hover:shadow-[inset_0_0_40px_var(--glow)] group-hover:ring-accent" />
        <span
          className={`absolute left-4 top-4 border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] backdrop-blur ${status.className}`}
        >
          {status.label}
        </span>
        <span className="absolute right-4 top-4 bg-background/80 px-3 py-1 font-mono text-sm font-bold tabular-nums text-accent backdrop-blur">
          {car.price}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold uppercase tracking-tight">{car.name}</h3>
        <dl className="mt-5 grid grid-cols-3 gap-4 border-t border-border pt-5">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Рік</dt>
            <dd className="mt-1 font-mono text-sm font-semibold tabular-nums">{car.year}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Пробіг</dt>
            <dd className="mt-1 font-mono text-sm font-semibold tabular-nums">{car.mileage}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Двигун</dt>
            <dd className="mt-1 text-sm font-medium leading-tight">{car.engine}</dd>
          </div>
        </dl>

        <a
          href="https://t.me/grand_the_auto_13"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-foreground transition-colors group-hover:text-accent"
        >
          Переглянути
          <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
        </a>
      </div>
    </article>
  )
}
