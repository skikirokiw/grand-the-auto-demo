'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

const navLinks = [
  { label: 'Авто', href: '/avto' },
  { label: 'Підбір', href: '/pidbir' },
  { label: 'Викуп', href: '/vykup' },
  { label: 'Обмін', href: '/obmin' },
  { label: 'Контакти', href: '/kontakty' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${
        scrolled ? 'border-border bg-background/85' : 'border-transparent bg-background/40'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center">
          <img
            src="/logo.png"
            alt="GRAND THE AUTO 13"
            className="h-9 w-auto object-contain sm:h-11 md:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-underline text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="https://t.me/grand_the_auto_13"
            target="_blank"
            rel="noopener noreferrer"
            className="glow-accent hidden bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-accent-hover lg:inline-block"
          >
            Написати
          </a>
          <button
            type="button"
            aria-label="Меню"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span
              className={`h-px w-6 bg-foreground transition-transform ${open ? 'translate-y-[7px] rotate-45' : ''}`}
            />
            <span className={`h-px w-6 bg-foreground transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span
              className={`h-px w-6 bg-foreground transition-transform ${open ? '-translate-y-[7px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://t.me/grand_the_auto_13"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-4 bg-accent px-5 py-3 text-center text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground"
            >
              Написати
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
