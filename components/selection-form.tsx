'use client'

const fields = [
  { id: 'name', label: "Ім'я", placeholder: 'Олександр', type: 'text' },
  { id: 'contact', label: 'Телефон / Telegram', placeholder: '+380 / @username', type: 'text' },
  { id: 'budget', label: 'Бюджет', placeholder: '$20 000 — $60 000', type: 'text' },
  { id: 'car', label: 'Що шукаєш?', placeholder: 'Седан, кросовер, спорт…', type: 'text' },
]

export function SelectionForm() {
  return (
    <section id="selection" className="bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div className="flex flex-col justify-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
            Підбір авто
          </span>
          <h2 className="mt-4 text-balance text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
            Підберемо авто під тебе
          </h2>
          <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Напиши бюджет, бажаний клас авто і задачу — підкинемо варіанти, які реально варто
            дивитись.
          </p>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="border border-border bg-graphite p-8 lg:p-10"
        >
          <div className="grid gap-6">
            {fields.map((field) => (
              <div key={field.id} className="flex flex-col gap-2">
                <label
                  htmlFor={field.id}
                  className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground"
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type={field.type}
                  placeholder={field.placeholder}
                  className="border-b border-border bg-transparent pb-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent"
                />
              </div>
            ))}
          </div>
          <button
            type="submit"
            className="glow-accent mt-10 w-full bg-accent px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Отримати варіанти
          </button>
        </form>
      </div>
    </section>
  )
}
