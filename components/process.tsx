const steps = [
  { num: '01', title: 'Ви залишаєте запит', text: 'Бюджет, клас авто, задача — пишеш нам у Telegram або через форму.' },
  { num: '02', title: 'Ми підбираємо варіанти', text: 'Тільки релевантні машини, які реально варто дивитись.' },
  { num: '03', title: 'Перевіряємо авто', text: 'Історія, технічний стан, юридична чистота.' },
  { num: '04', title: 'Супроводжуємо угоду', text: 'Від першого огляду до отримання ключів.' },
]

export function Process() {
  return (
    <section className="bg-graphite py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Процес</span>
          <h2 className="mt-4 text-balance text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
            Як ми працюємо
          </h2>
        </div>

        <div className="mt-16 grid gap-px border-t-2 border-accent/30 md:grid-cols-4">
          {steps.map((step) => (
            <div key={step.num} className="relative pt-8 md:pr-8">
              <span className="absolute left-0 top-0 h-0.5 w-16 bg-accent" />
              <p className="font-mono text-5xl font-extrabold tabular-nums text-accent text-glow">
                {step.num}
              </p>
              <h3 className="mt-6 text-lg font-bold uppercase tracking-tight">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
