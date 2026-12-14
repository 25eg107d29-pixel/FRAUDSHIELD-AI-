import { Check, Lock } from 'lucide-react'

const principles = [
  {
    title: 'Explainable analysis',
    body: 'Every verdict comes with the reasoning behind it — nothing is a black box.',
  },
  {
    title: 'Files never executed',
    body: 'Files are inspected statically. Sentinel never runs, opens, or launches them.',
  },
  {
    title: 'Protective actions require confirmation',
    body: 'Sentinel recommends — you decide. No action is taken without your say-so.',
  },
  {
    title: 'Safe-by-design investigation',
    body: 'The entire process is built to keep you and your data out of harm\u2019s way.',
  },
]

export function Security() {
  return (
    <section
      id="security"
      className="scroll-mt-20 border-t border-border/60 py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-widest text-gold">
            <Lock className="size-3.5" />
            Security
          </span>
          <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Built to protect you, not just to warn you.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Sentinel is designed around a simple principle: investigating a
            threat should never create a new one. Every part of the process is
            transparent and stays firmly under your control.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {principles.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <span className="flex size-8 items-center justify-center rounded-full border border-safe/40 bg-safe/10 text-safe">
                <Check className="size-4" />
              </span>
              <h3 className="mt-4 text-sm font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
