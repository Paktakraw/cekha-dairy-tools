import {
  ACCOUNT_NAME_MAX_LENGTH,
  BANK_NAME_MAX_LENGTH,
  ITEM_NAME_MAX_LENGTH,
  PERCENT_MAX_BASIS_POINTS,
  PERSON_NAME_MAX_LENGTH,
  PRICE_MAX_SATANG,
} from '../constants.ts'
import type { BillItem, ChargeSettings, ChargeValidation, ItemValidation, PaymentInfo, PaymentValidation, Person } from '../types/splitBill.ts'
import { parseBasisPoints, parseSatang } from './money.ts'

export function normalizeName(name: string): string {
  return name.trim().replace(/\s+/g, ' ')
}

export function validatePersonName(name: string, people: Person[]): string | undefined {
  const normalized = normalizeName(name)
  if (normalized === '') return 'กรุณากรอกชื่อ'
  if (normalized.length > PERSON_NAME_MAX_LENGTH) return `ชื่อต้องไม่เกิน ${PERSON_NAME_MAX_LENGTH} ตัวอักษร`
  const lowered = normalized.toLowerCase()
  if (people.some((person) => normalizeName(person.name).toLowerCase() === lowered)) return 'มีชื่อนี้อยู่แล้ว'
  return undefined
}

export function validateItem(item: BillItem, knownPersonIds: Set<string>): ItemValidation {
  const errors: ItemValidation['errors'] = {}
  const nameBlank = item.name.trim() === ''
  const priceBlank = item.price.trim() === ''
  const blank = nameBlank && priceBlank
  if (item.name.trim().length > ITEM_NAME_MAX_LENGTH) errors.name = `ชื่อต้องไม่เกิน ${ITEM_NAME_MAX_LENGTH} ตัวอักษร`
  if (!blank) {
    const satang = parseSatang(item.price)
    if (priceBlank) errors.price = 'กรุณากรอกราคา'
    else if (satang === null) errors.price = 'ราคาต้องเป็นตัวเลข ทศนิยมไม่เกิน 2 ตำแหน่ง'
    else if (satang <= 0) errors.price = 'ราคาต้องมากกว่า 0'
    else if (satang > PRICE_MAX_SATANG) errors.price = 'ราคาต้องไม่เกิน 1,000,000 บาท'
  }
  const noParticipants = !blank && !item.participantIds.some((id) => knownPersonIds.has(id))
  return { blank, errors, noParticipants }
}

function validatePercent(enabled: boolean, text: string): string | undefined {
  if (!enabled) return undefined
  const basisPoints = parseBasisPoints(text)
  if (basisPoints === null) return 'ต้องเป็นตัวเลข ทศนิยมไม่เกิน 2 ตำแหน่ง'
  if (basisPoints > PERCENT_MAX_BASIS_POINTS) return 'ต้องอยู่ระหว่าง 0–100'
  return undefined
}

export function validateCharges(charges: ChargeSettings): ChargeValidation {
  return {
    servicePercent: validatePercent(charges.serviceEnabled, charges.servicePercent),
    vatPercent: validatePercent(charges.vatEnabled, charges.vatPercent),
  }
}

const PHONE_PATTERN = /^0\d{9}$/
const NATIONAL_ID_PATTERN = /^\d{13}$/
const BANK_ACCOUNT_PATTERN = /^\d{10,15}$/

export function digitsOnly(text: string): string {
  return text.replace(/[\s-]/g, '')
}

export function validatePayment(payment: PaymentInfo): PaymentValidation {
  const errors: PaymentValidation = {}
  if (payment.accountName.trim().length > ACCOUNT_NAME_MAX_LENGTH) errors.accountName = `ต้องไม่เกิน ${ACCOUNT_NAME_MAX_LENGTH} ตัวอักษร`
  if (payment.bankName.trim().length > BANK_NAME_MAX_LENGTH) errors.bankName = `ต้องไม่เกิน ${BANK_NAME_MAX_LENGTH} ตัวอักษร`
  const number = digitsOnly(payment.number)
  if (number === '') return errors
  if (payment.method === 'promptpay-phone' && !PHONE_PATTERN.test(number)) errors.number = 'เบอร์โทรต้องเป็นตัวเลข 10 หลัก ขึ้นต้นด้วย 0'
  if (payment.method === 'promptpay-id' && !NATIONAL_ID_PATTERN.test(number)) errors.number = 'เลขบัตรประชาชนต้องเป็นตัวเลข 13 หลัก'
  if (payment.method === 'bank-account' && !BANK_ACCOUNT_PATTERN.test(number)) errors.number = 'เลขบัญชีต้องเป็นตัวเลข 10–15 หลัก'
  return errors
}

export function hasErrors(errors: object): boolean {
  return Object.values(errors).some((value) => value !== undefined)
}
