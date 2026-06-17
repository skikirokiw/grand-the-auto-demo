export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string
  title: string
  text?: string
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-graphite pb-16 pt-36 lg:pb-20 lg:pt-44">
      <div
        className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full opacity-40 blur-[120px]"
        style={{ background: 'var(--glow)' }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">{eyebrow}</span>
        <h1 className="mt-4 text-balance text-4xl font-extrabold uppercase tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {text ? (
          <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-muted-foreground">{text}</p>
        ) : null}
      </div>
    </section>
  )
}
