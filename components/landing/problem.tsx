import { Eye, MailWarning, Link2 } from 'lucide-react'

const disguises = [
  {
    icon: MailWarning,
    title: 'Trusted senders',
    body: 'Attackers spoof names, logos, and reply threads so a message feels like it came from someone you know.',
  },
  {
    icon: Link2,
    title: 'Familiar-looking links',
    body: 'A single swapped character or lookalike domain turns a normal link into a credential-harvesting trap.',
  },
  {
    icon: Eye,
    title: 'Everyday requests',
    body: 'Invoices, shared docs, and password resets are routine — which is exactly why malicious ones slip through.',
  },
]

export function Problem() {
  return (
    <section className="border-t border-border/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-widest text-gold">
            The Problem
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Threats don&apos;t always look dangerous.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Modern phishing and malicious content are designed to look
            legitimate. They mirror the tools and language you use every day, so
            the warning signs are easy to miss — until it&apos;s too late.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {disguises.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-lavender/40"
            >
              <span className="flex size-10 items-center justify-center rounded-lg border border-border bg-secondary/50 text-lavender">
                <item.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
