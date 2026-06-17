const trustLabels = [
  'Продаж · Викуп · Обмін',
  'Індивідуальний підбір',
  'Доставка з ЄС',
]

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/hero-gclass.png"
          alt="Чорний автомобіль у темному шоурумі з зеленим неоновим підсвічуванням"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-6 pt-28 lg:px-10">
        <div className="max-w-3xl">
          <span className="mb-6 inline-flex items-center gap-2 border border-accent/40 bg-accent/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
            <span className="h-1.5 w-1.5 bg-accent" />
            Grand The Auto 13
          </span>
          <h1 className="text-balance text-4xl font-extrabold uppercase leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
            Авто, яке хочеться <span className="text-accent text-glow">забрати</span> сьогодні
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Продаж, викуп, обмін і підбір авто під ваш бюджет, стиль і задачу.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="/avto"
              className="glow-accent bg-accent px-8 py-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Дивитись авто
            </a>
            <a
              href="https://t.me/grand_the_auto_13"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border px-8 py-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Написати в Telegram
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
            {trustLabels.map((label) => (
              <div key={label} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-accent" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
