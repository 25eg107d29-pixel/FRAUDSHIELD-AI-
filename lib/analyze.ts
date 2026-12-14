import type { ScanResultData, Verdict } from '@/components/landing/scan-result'

type Kind = 'url' | 'message' | 'file'

function verdictFromScore(score: number): Verdict {
  if (score >= 70) return 'dangerous'
  if (score >= 35) return 'suspicious'
  return 'safe'
}

function recFor(v: Verdict): string {
  return v === 'dangerous' ? 'BLOCK' : v === 'suspicious' ? 'VERIFY' : 'PROCEED'
}

const urgencyWords = [
  'urgent',
  'immediately',
  'verify',
  'suspend',
  'password',
  'account',
  'reset',
  'confirm',
  'login',
  'winner',
  'prize',
  'gift card',
  'invoice',
  'wire',
  'bank',
]

const riskyTlds = ['.zip', '.mov', '.top', '.xyz', '.click', '.link', '.live']
const riskyFileExt = [
  '.exe',
  '.scr',
  '.js',
  '.vbs',
  '.bat',
  '.cmd',
  '.jar',
  '.msi',
]

/**
 * Lightweight, fully client-side heuristic analysis.
 * No network, backend, or AI calls — this inspects the input string only.
 */
export function analyze(kind: Kind, raw: string): ScanResultData {
  const input = raw.trim()
  const lower = input.toLowerCase()
  let score = 4
  const indicators: string[] = []

  if (kind === 'url') {
    if (/https?:\/\//.test(lower)) {
      if (lower.startsWith('http://')) {
        score += 25
        indicators.push('No HTTPS')
      }
    }
    if (/\d{1,3}(\.\d{1,3}){3}/.test(lower)) {
      score += 30
      indicators.push('Raw IP Address')
    }
    if (/-|@/.test(lower.replace(/^https?:\/\//, ''))) {
      score += 15
      indicators.push('Obfuscated Host')
    }
    if (riskyTlds.some((t) => lower.includes(t))) {
      score += 20
      indicators.push('Risky Domain Ending')
    }
    if (/(login|verify|secure|account|reset|update)/.test(lower)) {
      score += 25
      indicators.push('Credential Bait')
    }
    if (lower.length > 60) {
      score += 10
      indicators.push('Unusually Long URL')
    }
    if (indicators.length === 0) indicators.push('Recognized Structure')
  }

  if (kind === 'message') {
    const hits = urgencyWords.filter((w) => lower.includes(w))
    if (hits.length) {
      score += Math.min(hits.length * 14, 60)
      indicators.push('Urgency / Pressure Language')
    }
    if (/https?:\/\/|www\./.test(lower)) {
      score += 20
      indicators.push('Embedded Link')
    }
    if (/(password|otp|one[- ]?time|credential|ssn|card number)/.test(lower)) {
      score += 25
      indicators.push('Credential Request')
    }
    if (/!{2,}|\$|£|€/.test(input)) {
      score += 10
      indicators.push('Financial / Alarm Signals')
    }
    if (indicators.length === 0) indicators.push('No Obvious Red Flags')
  }

  if (kind === 'file') {
    if (riskyFileExt.some((e) => lower.endsWith(e))) {
      score += 55
      indicators.push('Executable File Type')
    }
    if (/\.[a-z0-9]{2,4}\.(zip|rar|7z|gz)$/.test(lower)) {
      score += 30
      indicators.push('Double Extension')
    }
    if (/(invoice|receipt|payment|resume|cv|photo)/.test(lower)) {
      score += 12
      indicators.push('Common Lure Name')
    }
    if (/\.(pdf|docx|xlsx|png|jpg|txt)$/.test(lower)) {
      indicators.push('Recognized Document Type')
    }
    if (indicators.length === 0) indicators.push('Unknown File Type')
  }

  score = Math.max(2, Math.min(98, score))
  const verdict = verdictFromScore(score)

  const explanation =
    verdict === 'dangerous'
      ? 'Multiple high-risk signals were found together. This is a pattern commonly seen in phishing and malicious content — treat it as a threat.'
      : verdict === 'suspicious'
        ? 'Some signals are worth a second look. It is not clearly malicious, but verify through a trusted channel before you act.'
        : 'No meaningful risk signals were detected. Nothing here suggests this is unsafe, though caution is always wise.'

  return {
    verdict,
    score,
    target: input.length > 68 ? input.slice(0, 68) + '…' : input,
    indicators: indicators.slice(0, 4),
    explanation,
    recommendation: recFor(verdict),
  }
}
