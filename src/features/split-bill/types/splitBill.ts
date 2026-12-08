import type { PAYMENT_METHOD_LABELS } from '../constants'

export type PaymentMethod = keyof typeof PAYMENT_METHOD_LABELS

export interface Person {
  id: string
  name: string
}

export interface BillItem {
  id: string
  name: string
  price: string
  participantIds: string[]
}

export interface ChargeSettings {
  serviceEnabled: boolean
  servicePercent: string
  vatEnabled: boolean
  vatPercent: string
}

export interface PaymentInfo {
  accountName: string
  method: PaymentMethod
  bankName: string
  number: string
}

export interface ItemValidation {
  blank: boolean
  errors: { name?: string; price?: string }
  noParticipants: boolean
}

export interface ChargeValidation {
  servicePercent?: string
  vatPercent?: string
}

export interface PaymentValidation {
  number?: string
  accountName?: string
  bankName?: string
}

export interface PersonShare {
  personId: string
  itemIds: string[]
  foodSatang: number
  serviceSatang: number
  vatSatang: number
  totalSatang: number
}

export interface BillResult {
  shares: PersonShare[]
  foodSatang: number
  serviceSatang: number
  vatSatang: number
  totalSatang: number
  ignoredItemIds: string[]
}

export interface SavedProfile {
  names: string[]
  payment: PaymentInfo
}
