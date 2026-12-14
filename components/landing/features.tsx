import {
  Link2,
  MessagesSquare,
  FileSearch,
  Gauge,
  MessageSquareText,
  ShieldCheck,
} from 'lucide-react'

const features = [
  {
    icon: Link2,
    title: 'URL Security Analysis',
    body: 'Inspect links for lookalike domains, redirects, and known malicious patterns before you visit them.',
  },
  {
    icon: MessagesSquare,
    title: 'Email & Message Analysis',
    body: 'Detect phishing language, spoofed senders, urgency tactics, and credential-harvesting attempts.',
  },
  {
    icon: FileSearch,
    title: 'File Safety Analysis',
    body: 'Examine files for risky characteristics — without ever executing or opening them.',
  },
  {
    icon: Gauge,
    title: 'Explainable Risk Score',
    body: 'A single, easy-to-read score from safe to dangerous, backed by the signals behind it.',
  },
  {
    icon: MessageSquareText,
    title: 'Plain-Language Reasoning',
    body: 'No jargon. Understand exactly why something is risky in words that make sense.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe Recommended Actions',
    body: 'Get a clear next step — block, verify, or proceed — so you always know what to do.',
  },
]

export function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-20 border-t border-border/60 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-widest text-gold">
            Features
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Everything you need to think before you click.
          </h2>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group bg-card p-7 transition-colors hover:bg-secondary/40"
            >
              <span className="flex size-11 items-center justify-center rounded-xl border border-border bg-secondary/60 text-lavender transition-colors group-hover:border-lavender/40">
                <feature.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-base font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
