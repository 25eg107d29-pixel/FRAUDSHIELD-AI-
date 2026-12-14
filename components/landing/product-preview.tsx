'use client'

import { useState } from 'react'
import { ScanResult, type Verdict } from './scan-result'
import { sampleScans } from './sample-scans'

const tabs: { key: Verdict; label: string }[] = [
  { key: 'safe', label: 'Safe' },
  { key: 'suspicious', label: 'Suspicious' },
  { key: 'dangerous', label: 'Dangerous' },
]

export function ProductPreview() {
  const [active, setActive] = useState<Verdict>('dangerous')

  return (
    <section
      id="preview"
      className="scroll-mt-20 border-t border-border/60 py-20 md:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-gold">
            Product Preview
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            See exactly what Sentinel tells you.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            A clear score, the signals behind it, plain-language reasoning, and
            a recommended next step. Switch between example verdicts below.
          </p>
        </div>

        <div className="mt-10">
          <div
            role="tablist"
            aria-label="Example scan verdicts"
            className="mx-auto mb-6 inline-flex w-full max-w-sm items-center gap-1 rounded-xl border border-border bg-secondary/40 p-1"
          >
            {tabs.map((tab) => (
              <button
                key={tab.key}
                role="tab"
                aria-selected={active === tab.key}
                onClick={() => setActive(tab.key)}
                className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active === tab.key
                    ? 'bg-lavender text-lavender-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div key={active} className="animate-in fade-in duration-300">
            <ScanResult data={sampleScans[active]} />
          </div>
        </div>
      </div>
    </section>
  )
}
