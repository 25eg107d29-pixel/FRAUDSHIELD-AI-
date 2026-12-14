'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Link2, MessagesSquare, FileSearch, Search, Info } from 'lucide-react'
import { analyze } from '@/lib/analyze'
import { ScanResult, type ScanResultData } from '@/components/landing/scan-result'

type Kind = 'url' | 'message' | 'file'

const kinds: { key: Kind; label: string; icon: typeof Link2; placeholder: string }[] = [
  {
    key: 'url',
    label: 'URL',
    icon: Link2,
    placeholder: 'https://example.com/reset-your-password',
  },
  {
    key: 'message',
    label: 'Message',
    icon: MessagesSquare,
    placeholder: 'Paste the suspicious email or text message here…',
  },
  {
    key: 'file',
    label: 'File name',
    icon: FileSearch,
    placeholder: 'invoice_march.pdf.zip',
  },
]

export default function ScanPage() {
  const [kind, setKind] = useState<Kind>('url')
  const [value, setValue] = useState('')
  const [result, setResult] = useState<ScanResultData | null>(null)
  const [scanning, setScanning] = useState(false)

  const active = kinds.find((k) => k.key === kind)!

  const runScan = () => {
    if (!value.trim()) return
    setScanning(true)
    setResult(null)
    // brief delay for a considered, deliberate feel — purely local
    setTimeout(() => {
      setResult(analyze(kind, value))
      setScanning(false)
    }, 650)
  }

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
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Security Scan
        </h1>
        <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
          Submit a link, message, or file name and Sentinel will investigate it
          for risk signals — right here in your browser.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-card p-5 md:p-6">
        <div className="inline-flex w-full flex-wrap gap-1 rounded-xl border border-border bg-secondary/40 p-1">
          {kinds.map((k) => (
            <button
              key={k.key}
              onClick={() => {
                setKind(k.key)
                setResult(null)
              }}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                kind === k.key
                  ? 'bg-lavender text-lavender-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <k.icon className="size-4" />
              {k.label}
            </button>
          ))}
        </div>

        <div className="mt-4">
          {kind === 'message' ? (
            <textarea
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={active.placeholder}
              rows={5}
              className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-lavender/60"
            />
          ) : (
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing) runScan()
              }}
              placeholder={active.placeholder}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-lavender/60"
            />
          )}
        </div>

        <button
          onClick={runScan}
          disabled={!value.trim() || scanning}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-lavender px-6 py-3.5 text-sm font-semibold text-lavender-foreground transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          <Search className="size-4" />
          {scanning ? 'Investigating…' : 'Run Security Scan'}
        </button>

        <p className="mt-3 flex items-start gap-2 text-xs text-muted-foreground">
          <Info className="mt-0.5 size-3.5 shrink-0" />
          Analysis runs locally in your browser using heuristic signals. Files
          are never uploaded or executed.
        </p>
      </div>

      {result && (
        <div className="mt-8 animate-in fade-in slide-in-from-bottom-2 duration-400">
          <ScanResult data={result} />
        </div>
      )}
    </main>
  )
}
