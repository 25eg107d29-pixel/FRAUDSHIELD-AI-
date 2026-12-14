import Link from 'next/link'
import { ArrowRight, ShieldCheck } from 'lucide-react'

export function FinalCta() {
  return (
    <section className="border-t border-border/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="glow-lavender relative overflow-hidden rounded-3xl border border-lavender/25 bg-card px-6 py-16 text-center md:px-16 md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-lavender/10 blur-[100px]" />
          </div>

          <span className="mx-auto flex size-12 items-center justify-center rounded-xl border border-lavender/30 bg-lavender/10 text-lavender">
            <ShieldCheck className="size-6" />
          </span>

          <h2 className="mx-auto mt-6 max-w-xl text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Before you click, ask Sentinel.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Understand the threat and make the safer choice — in seconds.
          </p>

          <Link
            href="/scan"
            className="group mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-lavender px-6 py-3.5 text-sm font-semibold text-lavender-foreground shadow-[0_12px_40px_-10px_oklch(0.78_0.11_295/0.6)] transition-transform hover:-translate-y-0.5"
          >
            Start a Security Scan
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
