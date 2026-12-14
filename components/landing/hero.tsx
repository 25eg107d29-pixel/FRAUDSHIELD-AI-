import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { RiskDashboard } from './risk-dashboard'

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* subtle backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-lavender/5 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(oklch(0.97 0.005 285) 1px, transparent 1px), linear-gradient(90deg, oklch(0.97 0.005 285) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage:
              'radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)',
          }}
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-lavender/30 bg-lavender/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-widest text-lavender">
            <Sparkles className="size-3.5" />
            AI-Assisted Threat Analysis
          </span>

          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Your <span className="text-lavender">AI-Powered</span> Security Guard
          </h1>

          <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Scan links, files, and messages. Understand the risk before you
            click, open, or respond.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/scan"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-lavender px-6 py-3.5 text-sm font-semibold text-lavender-foreground shadow-[0_12px_40px_-10px_oklch(0.78_0.11_295/0.6)] transition-transform hover:-translate-y-0.5"
            >
              Start Scanning
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary/40 px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              View Demo
            </Link>
          </div>

          <div className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-gold" />
            Explainable, safe-by-design investigation — no files are ever
            executed.
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <RiskDashboard />
        </div>
      </div>
    </section>
  )
}
