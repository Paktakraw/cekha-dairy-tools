import { MAX_ITEMS, MAX_PEOPLE, MIN_PEOPLE_TO_SPLIT } from '../constants.ts'
import type { BillItem, BillResult, ChargeSettings, Person, PersonShare } from '../types/splitBill.ts'
import { parseBasisPoints, parseSatang } from './money.ts'

export interface ChargeRates {
  serviceBasisPoints: number
  vatBasisPoints: number
}

export function chargeRates(charges: ChargeSettings): ChargeRates {
  const service = charges.serviceEnabled ? parseBasisPoints(charges.servicePercent) : 0
  const vat = charges.vatEnabled ? parseBasisPoints(charges.vatPercent) : 0
  return { serviceBasisPoints: service ?? 0, vatBasisPoints: vat ?? 0 }
}

export function distribute(totalSatang: number, weights: bigint[]): number[] {
  const weightSum = weights.reduce((sum, weight) => sum + weight, 0n)
  if (weightSum === 0n) return weights.map(() => 0)
  const total = BigInt(totalSatang)
  const floors = weights.map((weight) => (total * weight) / weightSum)
  const remainders = weights.map((weight, index) => ({ index, remainder: (total * weight) % weightSum }))
  const leftover = Number(total - floors.reduce((sum, floor) => sum + floor, 0n))
  const order = [...remainders].sort((a, b) => {
    if (a.remainder === b.remainder) return a.index - b.index
    return a.remainder > b.remainder ? -1 : 1
  })
  const result = floors.map((floor) => Number(floor))
  for (let i = 0; i < leftover; i += 1) result[order[i].index] += 1
  return result
}

function roundedPortion(baseSatang: number, basisPoints: number): number {
  return Number((BigInt(baseSatang) * BigInt(basisPoints) * 2n + 10_000n) / 20_000n)
}

function greatestCommonDivisor(a: bigint, b: bigint): bigint {
  return b === 0n ? a : greatestCommonDivisor(b, a % b)
}

interface CountedItem {
  id: string
  priceSatang: number
  participantIds: string[]
}

export function countedItems(items: BillItem[], people: Person[]): { counted: CountedItem[]; ignoredItemIds: string[] } {
  const personIds = new Set(people.map((person) => person.id))
  const counted: CountedItem[] = []
  const ignoredItemIds: string[] = []
  for (const item of items) {
    const priceSatang = parseSatang(item.price)
    const participantIds = item.participantIds.filter((id) => personIds.has(id))
    if (priceSatang === null || priceSatang <= 0 || participantIds.length === 0) {
      ignoredItemIds.push(item.id)
    } else {
      counted.push({ id: item.id, priceSatang, participantIds })
    }
  }
  return { counted, ignoredItemIds }
}

export function computeBill(people: Person[], items: BillItem[], rates: ChargeRates): BillResult | null {
  if (people.length < MIN_PEOPLE_TO_SPLIT || people.length > MAX_PEOPLE || items.length > MAX_ITEMS) return null
  const { counted, ignoredItemIds } = countedItems(items, people)
  if (counted.length === 0) return null

  const commonDenominator = counted.reduce((acc, item) => {
    const n = BigInt(item.participantIds.length)
    return (acc * n) / greatestCommonDivisor(acc, n)
  }, 1n)

  const foodWeights = people.map((person) =>
    counted.reduce(
      (sum, item) =>
        item.participantIds.includes(person.id)
          ? sum + BigInt(item.priceSatang) * (commonDenominator / BigInt(item.participantIds.length))
          : sum,
      0n,
    ),
  )

  const foodSatang = counted.reduce((sum, item) => sum + item.priceSatang, 0)
  const serviceSatang = roundedPortion(foodSatang, rates.serviceBasisPoints)
  const vatSatang = roundedPortion(foodSatang + serviceSatang, rates.vatBasisPoints)

  const foodShares = distribute(foodSatang, foodWeights)
  const serviceShares = distribute(serviceSatang, foodWeights)
  const vatShares = distribute(vatSatang, foodWeights)

  const shares: PersonShare[] = people.map((person, index) => ({
    personId: person.id,
    itemIds: counted.filter((item) => item.participantIds.includes(person.id)).map((item) => item.id),
    foodSatang: foodShares[index],
    serviceSatang: serviceShares[index],
    vatSatang: vatShares[index],
    totalSatang: foodShares[index] + serviceShares[index] + vatShares[index],
  }))

  return {
    shares,
    foodSatang,
    serviceSatang,
    vatSatang,
    totalSatang: foodSatang + serviceSatang + vatSatang,
    ignoredItemIds,
  }
}

export function sharesMatchTotal(result: BillResult): boolean {
  return result.shares.reduce((sum, share) => sum + share.totalSatang, 0) === result.totalSatang
}
