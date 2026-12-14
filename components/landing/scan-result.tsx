import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Check,
  Ban,
  ShieldQuestion,
} from 'lucide-react'

export type Verdict = 'safe' | 'suspicious' | 'dangerous'

export type ScanResultData = {
  verdict: Verdict
  score: number
  target: string
  indicators: string[]
  explanation: string
  recommendation: string
}

const config: Record<
  Verdict,
  {
    label: string
    tone: string
    bar: string
    chipBorder: string
    chipBg: string
    icon: typeof ShieldCheck
    recIcon: typeof Check
  }
> = {
  safe: {
    label: 'SAFE',
    tone: 'text-safe',
    bar: 'bg-safe',
    chipBorder: 'border-safe/40',
    chipBg: 'bg-safe/10',
    icon: ShieldCheck,
    recIcon: Check,
  },
  suspicious: {
    label: 'SUSPICIOUS',
    tone: 'text-warning',
    bar: 'bg-warning',
    chipBorder: 'border-warning/40',
    chipBg: 'bg-warning/10',
    icon: ShieldQuestion,
    recIcon: AlertTriangle,
  },
  dangerous: {
    label: 'DANGEROUS',
    tone: 'text-danger',
    bar: 'bg-danger',
    chipBorder: 'border-danger/40',
    chipBg: 'bg-danger/10',
    icon: ShieldAlert,
    recIcon: Ban,
  },
}

export function ScanResult({ data }: { data: ScanResultData }) {
  const c = config[data.verdict]
  const Icon = c.icon
  const RecIcon = c.recIcon

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      {/* target bar */}
      <div className="flex items-center gap-2.5 border-b border-border px-5 py-3.5">
        <Icon className={`size-4 ${c.tone}`} />
        <span className="truncate font-mono text-xs text-muted-foreground">
          {data.target}
        </span>
      </div>

      <div className="grid gap-6 p-6 md:grid-cols-[auto_1fr]">
        {/* score dial */}
        <div className="flex flex-col items-center justify-center gap-3 md:pr-6 md:border-r md:border-border">
          <div>
            <p className="text-center text-[11px] uppercase tracking-widest text-muted-foreground">
              Risk Score
            </p>
            <p
              className={`text-center font-mono text-5xl font-semibold ${c.tone}`}
            >
              {data.score}
              <span className="text-xl text-muted-foreground">/100</span>
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border ${c.chipBorder} ${c.chipBg} px-3 py-1.5 text-xs font-semibold ${c.tone}`}
          >
            <Icon className="size-3.5" />
            {c.label}
          </span>
          <div className="h-1.5 w-32 overflow-hidden rounded-full bg-secondary">
            <div
              className={`h-full rounded-full ${c.bar}`}
              style={{ width: `${data.score}%` }}
            />
          </div>
        </div>

        {/* details */}
        <div className="space-y-5">
          <div>
            <p className="mb-2 text-[11px] uppercase tracking-widest text-muted-foreground">
              Detected Indicators
            </p>
            <div className="flex flex-wrap gap-2">
              {data.indicators.map((ind) => (
                <span
                  key={ind}
                  className={`rounded-full border ${c.chipBorder} ${c.chipBg} px-2.5 py-1 text-xs ${c.tone}`}
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-[11px] uppercase tracking-widest text-muted-foreground">
              Explanation
            </p>
            <p className="text-sm leading-relaxed text-foreground/90">
              {data.explanation}
            </p>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-border bg-secondary/40 px-4 py-3">
            <RecIcon className={`size-4 shrink-0 ${c.tone}`} />
            <div>
              <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
                Recommendation:{' '}
              </span>
              <span className={`text-sm font-semibold ${c.tone}`}>
                {data.recommendation}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
