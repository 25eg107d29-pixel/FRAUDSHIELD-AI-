import { Upload, Search, Lightbulb, CheckCircle2, ArrowRight } from 'lucide-react'

const steps = [
  {
    icon: Upload,
    title: 'Submit',
    body: 'Paste a URL, drop a file, or share a suspicious message.',
  },
  {
    icon: Search,
    title: 'Investigate',
    body: 'Sentinel inspects structure, behavior, and known risk signals.',
  },
  {
    icon: Lightbulb,
    title: 'Understand',
    body: 'Get a clear risk score with plain-language reasoning.',
  },
  {
    icon: CheckCircle2,
    title: 'Act',
    body: 'Follow a safe, recommended action — with you in control.',
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-t border-border/60 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-widest text-gold">
            How It Works
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            From suspicion to a clear decision.
          </h2>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl border border-lavender/30 bg-lavender/10 text-lavender">
                    <step.icon className="size-5" />
                  </span>
                  <span className="font-mono text-sm text-muted-foreground">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </div>
              {i < steps.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="absolute -right-3 top-1/2 hidden size-5 -translate-y-1/2 text-border md:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
