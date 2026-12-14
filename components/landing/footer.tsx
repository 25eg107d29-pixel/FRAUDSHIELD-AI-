import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'

const links = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Security', href: '#security' },
  { label: 'Demo', href: '/demo' },
]

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg border border-lavender/30 bg-lavender/10 text-lavender">
              <ShieldCheck className="size-[18px]" />
            </span>
            <span className="text-[15px] font-semibold tracking-tight">
              Sentinel AI Security Guard
            </span>
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">
            Understand the threat. Make the safer choice.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-5 md:px-8">
        <p className="border-t border-border/60 pt-6 text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Sentinel AI. Built for safer
          decisions.
        </p>
      </div>
    </footer>
  )
}
