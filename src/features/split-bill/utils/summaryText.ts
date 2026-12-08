import type { BillResult, PaymentInfo, Person } from '../types/splitBill.ts'
import type { ChargeRates } from './splitBill.ts'
import { formatBasisPoints, formatSatang } from './money.ts'
import { digitsOnly } from './validation.ts'

function formatPhone(digits: string): string {
  return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`
}

function formatNationalId(digits: string): string {
  return `${digits[0]}-${digits.slice(1, 5)}-${digits.slice(5, 10)}-${digits.slice(10, 12)}-${digits[12]}`
}

function formatAccountNumber(method: PaymentInfo['method'], digits: string): string {
  if (method === 'promptpay-phone') return formatPhone(digits)
  if (method === 'promptpay-id') return formatNationalId(digits)
  return digits
}

export function paymentLine(payment: PaymentInfo): string | null {
  const digits = digitsOnly(payment.number)
  if (digits === '') return null
  const formatted = formatAccountNumber(payment.method, digits)
  const bank = payment.method === 'bank-account' && payment.bankName.trim() !== '' ? ` ${payment.bankName.trim()}` : ''
  const label = payment.method === 'bank-account' ? `บัญชี${bank}` : 'พร้อมเพย์'
  const owner = payment.accountName.trim() !== '' ? ` (${payment.accountName.trim()})` : ''
  return `โอนที่: ${label} ${formatted}${owner}`
}

export function chargeLabel(rates: ChargeRates): string {
  const parts: string[] = []
  if (rates.serviceBasisPoints > 0) parts.push(`SC ${formatBasisPoints(rates.serviceBasisPoints)}%`)
  if (rates.vatBasisPoints > 0) parts.push(`VAT ${formatBasisPoints(rates.vatBasisPoints)}%`)
  return parts.length === 0 ? '' : ` (รวม ${parts.join(' + ')})`
}

export function buildSummaryText(people: Person[], result: BillResult, rates: ChargeRates, payment: PaymentInfo): string {
  const nameById = new Map(people.map((person) => [person.id, person.name.trim()]))
  const payers = result.shares.filter((share) => share.itemIds.length > 0)
  const lines = [
    '🍽️ สรุปยอดหารบิล',
    `ยอดรวม ${formatSatang(result.totalSatang)} บาท${chargeLabel(rates)}`,
    '',
    ...payers.map((share) => `${nameById.get(share.personId) ?? ''}: ${formatSatang(share.totalSatang)} บาท`),
  ]
  const payTo = paymentLine(payment)
  if (payTo !== null) lines.push('', payTo)
  return lines.join('\n')
}
