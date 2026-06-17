export function FinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden bg-background py-28 lg:py-40">
      <div className="absolute inset-0">
        <img
          src="/images/cta-bg.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/70" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center lg:px-10">
        <h2 className="text-balance text-4xl font-extrabold uppercase tracking-tight sm:text-5xl lg:text-6xl">
          Готовий знайти своє авто?
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground">
          Напиши нам — підберемо варіант під бюджет, стиль і задачу.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="https://t.me/grand_the_auto_13"
            target="_blank"
            rel="noopener noreferrer"
            className="glow-accent bg-accent px-8 py-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Написати в Telegram
          </a>
          <a
            href="/avto"
            className="border border-border px-8 py-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Дивитись авто
          </a>
        </div>
      </div>
    </section>
  )
}
