'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ShieldCheck, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Security', href: '#security' },
  { label: 'Demo', href: '#preview' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-border/70 bg-background/80 backdrop-blur-xl'
          : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Sentinel AI home">
          <span className="flex size-8 items-center justify-center rounded-lg border border-lavender/30 bg-lavender/10 text-lavender">
            <ShieldCheck className="size-[18px]" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight">
            Sentinel <span className="text-lavender">AI</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/demo"
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-foreground/90 transition-colors hover:text-foreground"
          >
            View Demo
          </Link>
          <Link
            href="/scan"
            className="rounded-lg bg-lavender px-4 py-2 text-sm font-semibold text-lavender-foreground shadow-[0_8px_30px_-8px_oklch(0.78_0.11_295/0.6)] transition-transform hover:-translate-y-0.5"
          >
            Start Scanning
          </Link>
        </div>

        <button
          type="button"
          className="flex size-9 items-center justify-center rounded-lg border border-border text-foreground md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background/95 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <Link
                href="/demo"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-border px-4 py-3 text-center text-sm font-medium"
              >
                View Demo
              </Link>
              <Link
                href="/scan"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-lavender px-4 py-3 text-center text-sm font-semibold text-lavender-foreground"
              >
                Start Scanning
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
