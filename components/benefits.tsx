const benefits = [
  { title: 'Досвід продажу авто', text: 'Сотні угод і репутація, яку видно в Instagram.' },
  { title: 'Підбір під бюджет', text: 'Максимум авто за твої гроші — без переплат.' },
  { title: 'Перевірка історії', text: 'Пробіг, ДТП, власники, юридична чистота.' },
  { title: 'Викуп та обмін', text: 'Здай старе або обміняй на наступне авто.' },
  { title: 'Доставка з ЄС', text: 'Привеземо потрібний варіант під ключ.' },
  { title: 'Нові надходження в Telegram', text: 'Свіжі авто першими бачать наші підписники.' },
]

export function Benefits() {
  return (
    <section className="bg-graphite py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Переваги</span>
          <h2 className="mt-4 text-balance text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
            Чому Grand The Auto 13
          </h2>
        </div>

        <div className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className="group bg-graphite p-8 transition-colors hover:bg-surface"
            >
              <span className="font-mono text-2xl font-extrabold tabular-nums text-accent transition-all group-hover:text-glow">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-5 text-lg font-bold uppercase tracking-tight">{b.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
