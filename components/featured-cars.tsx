import { getFeaturedCars } from '@/lib/cars'
import { CarCard } from '@/components/car-card'

export function FeaturedCars() {
  return (
    <section id="cars" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
          Інвентар
        </span>
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-balance text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
            Авто в наявності
          </h2>
          <a
            href="/avto"
            className="shrink-0 self-start border border-border px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-foreground transition-colors hover:border-accent hover:text-accent sm:self-auto"
          >
            Весь каталог →
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
          {getFeaturedCars().map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </section>
  )
}
