export function ContactStrip({
  title = 'Не знайшов потрібне авто?',
  text = 'Напиши менеджеру — підберемо варіант під бюджет, стиль і задачу.',
}: {
  title?: string
  text?: string
}) {
  return (
    <section className="border-t border-border bg-graphite py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 lg:flex-row lg:items-center lg:px-10">
        <div>
          <h2 className="text-balance text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">{text}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-4 sm:flex-row">
          <a
            href="https://t.me/grand_the_auto_13"
            target="_blank"
            rel="noopener noreferrer"
            className="glow-accent bg-accent px-8 py-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Написати менеджеру
          </a>
          <a
            href="tel:+380960300013"
            className="border border-border px-8 py-4 text-center text-xs font-bold uppercase tracking-[0.16em] text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Подзвонити
          </a>
        </div>
      </div>
    </section>
  )
}
