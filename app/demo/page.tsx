import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ScanResult } from '@/components/landing/scan-result'
import { sampleScans } from '@/components/landing/sample-scans'

const order = ['dangerous', 'suspicious', 'safe'] as const

const captions: Record<string, string> = {
  dangerous: 'A phishing link that impersonates a login page.',
  suspicious: 'A file disguising its real type behind a document name.',
  safe: 'A legitimate link with no meaningful risk signals.',
}

export default function DemoPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-10 md:px-8 md:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to home
      </Link>

      <div className="mt-8">
        <p className="text-xs font-medium uppercase tracking-widest text-gold">
          Demo
        </p>
        <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          What a Sentinel verdict looks like.
        </h1>
        <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
          Three worked examples across the risk spectrum — a score, the signals
          behind it, plain-language reasoning, and a recommended action.
        </p>
      </div>

      <div className="mt-10 space-y-10">
        {order.map((key) => (
          <div key={key}>
            <p className="mb-3 text-sm text-muted-foreground">{captions[key]}</p>
            <ScanResult data={sampleScans[key]} />
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center">
        <h2 className="text-balance text-xl font-semibold">
          Ready to check something yourself?
        </h2>
        <Link
          href="/scan"
          className="group inline-flex items-center justify-center gap-2 rounded-xl bg-lavender px-6 py-3.5 text-sm font-semibold text-lavender-foreground transition-transform hover:-translate-y-0.5"
        >
          Start a Security Scan
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </main>
  )
}
