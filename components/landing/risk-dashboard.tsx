import { AlertTriangle, Ban, KeyRound, Clock, ShieldAlert } from 'lucide-react'

const indicators = [
  { icon: KeyRound, label: 'Suspicious Login' },
  { icon: Clock, label: 'Urgency Signal' },
  { icon: ShieldAlert, label: 'Credential Request' },
]

export function RiskDashboard() {
  const score = 82

  return (
    <div className="relative w-full max-w-md">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-lavender/10 blur-3xl"
      />
      <div className="glow-lavender overflow-hidden rounded-2xl border border-border bg-card">
        {/* header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-danger" />
            <span className="text-xs font-medium text-muted-foreground">
              Threat Analysis
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            Live
          </span>
        </div>

        <div className="space-y-5 p-5">
          {/* score */}
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                Risk Score
              </p>
              <p className="mt-1 font-mono text-5xl font-semibold text-foreground">
                {score}
                <span className="text-2xl text-muted-foreground">/100</span>
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-danger/40 bg-danger/10 px-3 py-1.5 text-xs font-semibold text-danger">
              <AlertTriangle className="size-3.5" />
              DANGEROUS
            </span>
          </div>

          {/* score bar */}
          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-danger"
              style={{ width: `${score}%` }}
            />
          </div>

          {/* indicators */}
          <div>
            <p className="mb-2.5 text-xs uppercase tracking-widest text-muted-foreground">
              Detected
            </p>
            <ul className="space-y-2">
              {indicators.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-3 rounded-lg border border-border bg-secondary/40 px-3 py-2.5"
                >
                  <span className="flex size-7 items-center justify-center rounded-md bg-danger/10 text-danger">
                    <item.icon className="size-4" />
                  </span>
                  <span className="text-sm text-foreground">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* recommendation */}
          <div className="flex items-center justify-between rounded-xl border border-danger/30 bg-danger/5 px-4 py-3.5">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              Recommendation
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-danger">
              <Ban className="size-4" />
              BLOCK
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
