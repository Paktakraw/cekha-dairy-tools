const MONEY_PATTERN = /^\d+(\.\d{1,2})?$/
const PERCENT_PATTERN = /^\d+(\.\d{1,2})?$/

function cleanNumberText(text: string): string {
  return text.trim().replace(/,/g, '')
}

export function parseSatang(text: string): number | null {
  const cleaned = cleanNumberText(text)
  if (!MONEY_PATTERN.test(cleaned)) return null
  const [whole, fraction = ''] = cleaned.split('.')
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
}

export function parseBasisPoints(text: string): number | null {
  const cleaned = cleanNumberText(text)
  if (!PERCENT_PATTERN.test(cleaned)) return null
  const [whole, fraction = ''] = cleaned.split('.')
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
}

export function formatSatang(satang: number): string {
  const whole = Math.floor(satang / 100)
  const fraction = String(satang % 100).padStart(2, '0')
  return `${whole.toLocaleString('en-US')}.${fraction}`
}

export function formatBasisPoints(basisPoints: number): string {
  const whole = Math.floor(basisPoints / 100)
  const fraction = basisPoints % 100
  if (fraction === 0) return String(whole)
  return `${whole}.${String(fraction).padStart(2, '0').replace(/0$/, '')}`
}
