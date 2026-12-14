import type { ScanResultData } from './scan-result'

export const sampleScans: Record<string, ScanResultData> = {
  dangerous: {
    verdict: 'dangerous',
    score: 82,
    target: 'https://secure-account-verify.login-support.co/reset',
    indicators: ['Suspicious Login', 'Urgency Signal', 'Credential Request'],
    explanation:
      'This link mimics a familiar login page on a lookalike domain and pressures you to reset your password immediately. That combination is a common credential-theft pattern.',
    recommendation: 'BLOCK',
  },
  suspicious: {
    verdict: 'suspicious',
    score: 54,
    target: 'invoice_march.pdf.zip',
    indicators: ['Unexpected Archive', 'Double Extension'],
    explanation:
      'The file hides its real type behind a document-like name. It is not clearly malicious, but the disguise is worth verifying before you open it.',
    recommendation: 'VERIFY',
  },
  safe: {
    verdict: 'safe',
    score: 8,
    target: 'https://docs.company-portal.com/shared/report',
    indicators: ['Recognized Domain', 'Valid Certificate'],
    explanation:
      'This link points to an established domain with a valid certificate and no known risk signals. Nothing suggests it is unsafe.',
    recommendation: 'PROCEED',
  },
}
