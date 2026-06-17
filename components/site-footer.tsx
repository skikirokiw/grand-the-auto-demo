import Link from 'next/link'

const links = [
  { label: 'Головна', href: '/' },
  { label: 'Авто', href: '/avto' },
  { label: 'Підбір', href: '/pidbir' },
  { label: 'Викуп', href: '/vykup' },
  { label: 'Обмін', href: '/obmin' },
  { label: 'Контакти', href: '/kontakty' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3 lg:px-10">
        <div>
          <Link href="/" className="inline-flex items-center">
            <img
              src="/logo.png"
              alt="GRAND THE AUTO 13"
              className="h-8 w-auto object-contain sm:h-9"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Продаж, викуп, обмін і підбір авто під твій бюджет, стиль і задачу.
          </p>
        </div>

        <nav className="flex flex-col gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-muted-foreground">
            Навігація
          </span>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm uppercase tracking-[0.12em] text-foreground/90 transition-colors hover:text-accent"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-muted-foreground">
            Контакти
          </span>
          <a
            href="tel:+380960300013"
            className="text-sm text-foreground/90 transition-colors hover:text-accent"
          >
            +380 96 030 00 13
          </a>
          <a
            href="https://t.me/grand_the_auto_13"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-foreground/90 transition-colors hover:text-accent"
          >
            Telegram · @grand_the_auto_13
          </a>
          <a
            href="https://instagram.com/grand_the_auto13"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-foreground/90 transition-colors hover:text-accent"
          >
            Instagram · @grand_the_auto13
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
            © {new Date().getFullYear()} · Grand The Auto 13
          </p>
        </div>
      </div>
    </footer>
  )
}
