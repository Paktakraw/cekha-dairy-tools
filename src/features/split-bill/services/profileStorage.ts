import { PROFILE_STORAGE_KEY } from '../constants.ts'
import type { PaymentInfo, SavedProfile } from '../types/splitBill.ts'

export const EMPTY_PAYMENT: PaymentInfo = { accountName: '', method: 'promptpay-phone', bankName: '', number: '' }

const METHODS: PaymentInfo['method'][] = ['promptpay-phone', 'promptpay-id', 'bank-account']

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function textOrEmpty(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

export function parseProfile(raw: string | null): SavedProfile {
  const empty: SavedProfile = { names: [], payment: EMPTY_PAYMENT }
  if (raw === null) return empty
  try {
    const data: unknown = JSON.parse(raw)
    if (!isRecord(data)) return empty
    const names = Array.isArray(data.names) ? data.names.filter((name): name is string => typeof name === 'string') : []
    const payment = isRecord(data.payment) ? data.payment : {}
    const method = METHODS.find((candidate) => candidate === payment.method) ?? EMPTY_PAYMENT.method
    return {
      names,
      payment: { accountName: textOrEmpty(payment.accountName), method, bankName: textOrEmpty(payment.bankName), number: textOrEmpty(payment.number) },
    }
  } catch {
    return empty
  }
}

export function loadProfile(): SavedProfile {
  try {
    return parseProfile(window.localStorage.getItem(PROFILE_STORAGE_KEY))
  } catch {
    return { names: [], payment: EMPTY_PAYMENT }
  }
}

export function saveProfile(profile: SavedProfile): void {
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile))
  } catch {
    return
  }
}
