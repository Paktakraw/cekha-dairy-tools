import { useCallback, useMemo, useState } from 'react'
import { useToast } from '../../../shared/hooks/useToast'
import { DEFAULT_SERVICE_PERCENT, DEFAULT_VAT_PERCENT, MAX_ITEMS, MAX_PEOPLE } from '../constants'
import { loadProfile, saveProfile } from '../services/profileStorage'
import type { BillItem, ChargeSettings, ItemValidation, PaymentInfo, Person } from '../types/splitBill'
import { buildSummaryText } from '../utils/summaryText'
import { chargeRates, computeBill } from '../utils/splitBill'
import { hasErrors, normalizeName, validateCharges, validateItem, validatePayment, validatePersonName } from '../utils/validation'

let nextId = 0

function createId(prefix: string): string {
  nextId += 1
  return `${prefix}-${nextId}`
}

function restorePeople(names: string[]): Person[] {
  return names.reduce<Person[]>((people, name) => {
    if (people.length >= MAX_PEOPLE || validatePersonName(name, people) !== undefined) return people
    return [...people, { id: createId('person'), name: normalizeName(name) }]
  }, [])
}

function createItem(participantIds: string[]): BillItem {
  return { id: createId('item'), name: '', price: '', participantIds }
}

export function useSplitBill() {
  const toast = useToast()
  const [savedProfile] = useState(loadProfile)
  const [people, setPeople] = useState<Person[]>(() => restorePeople(savedProfile.names))
  const [payment, setPayment] = useState<PaymentInfo>(savedProfile.payment)
  const [items, setItems] = useState<BillItem[]>([])
  const [charges, setCharges] = useState<ChargeSettings>({
    serviceEnabled: true,
    servicePercent: DEFAULT_SERVICE_PERCENT,
    vatEnabled: true,
    vatPercent: DEFAULT_VAT_PERCENT,
  })

  const persist = useCallback((nextPeople: Person[], nextPayment: PaymentInfo) => {
    saveProfile({ names: nextPeople.map((person) => person.name), payment: nextPayment })
  }, [])

  const addPerson = useCallback(
    (name: string): string | undefined => {
      if (people.length >= MAX_PEOPLE) return `เพิ่มได้สูงสุด ${MAX_PEOPLE} คน`
      const error = validatePersonName(name, people)
      if (error !== undefined) return error
      const nextPeople = [...people, { id: createId('person'), name: normalizeName(name) }]
      setPeople(nextPeople)
      persist(nextPeople, payment)
      return undefined
    },
    [people, payment, persist],
  )

  const removePerson = useCallback(
    (personId: string) => {
      const nextPeople = people.filter((person) => person.id !== personId)
      setPeople(nextPeople)
      setItems((prev) => prev.map((item) => ({ ...item, participantIds: item.participantIds.filter((id) => id !== personId) })))
      persist(nextPeople, payment)
    },
    [people, payment, persist],
  )

  const addItem = useCallback(() => {
    setItems((prev) => (prev.length >= MAX_ITEMS ? prev : [...prev, createItem(people.map((person) => person.id))]))
  }, [people])

  const updateItem = useCallback((itemId: string, patch: Partial<Pick<BillItem, 'name' | 'price'>>) => {
    setItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, ...patch } : item)))
  }, [])

  const removeItem = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId))
  }, [])

  const toggleParticipant = useCallback((itemId: string, personId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id !== itemId
          ? item
          : {
              ...item,
              participantIds: item.participantIds.includes(personId)
                ? item.participantIds.filter((id) => id !== personId)
                : [...item.participantIds, personId],
            },
      ),
    )
  }, [])

  const setAllParticipants = useCallback(
    (itemId: string, everyone: boolean) => {
      const participantIds = everyone ? people.map((person) => person.id) : []
      setItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, participantIds } : item)))
    },
    [people],
  )

  const updateCharges = useCallback((patch: Partial<ChargeSettings>) => {
    setCharges((prev) => ({ ...prev, ...patch }))
  }, [])

  const updatePayment = useCallback(
    (patch: Partial<PaymentInfo>) => {
      const nextPayment = { ...payment, ...patch }
      setPayment(nextPayment)
      persist(people, nextPayment)
    },
    [payment, people, persist],
  )

  const knownPersonIds = useMemo(() => new Set(people.map((person) => person.id)), [people])

  const itemValidations = useMemo<Record<string, ItemValidation>>(
    () => Object.fromEntries(items.map((item) => [item.id, validateItem(item, knownPersonIds)])),
    [items, knownPersonIds],
  )
  const chargeErrors = useMemo(() => validateCharges(charges), [charges])
  const paymentErrors = useMemo(() => validatePayment(payment), [payment])
  const rates = useMemo(() => chargeRates(charges), [charges])
  const result = useMemo(() => computeBill(people, items, rates), [people, items, rates])

  const itemCountByPerson = useMemo(
    () =>
      Object.fromEntries(
        people.map((person) => [person.id, items.filter((item) => !itemValidations[item.id].blank && item.participantIds.includes(person.id)).length]),
      ),
    [people, items, itemValidations],
  )

  const hasItemProblems = items.some((item) => {
    const validation = itemValidations[item.id]
    return hasErrors(validation.errors) || validation.noParticipants
  })
  const canCopy = result !== null && !hasItemProblems && !hasErrors(chargeErrors) && !hasErrors(paymentErrors)
  const summaryText = useMemo(() => (result === null ? '' : buildSummaryText(people, result, rates, payment)), [people, result, rates, payment])

  const copySummary = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(summaryText)
      toast.success('คัดลอกข้อความสรุปแล้ว')
    } catch {
      toast.error('คัดลอกไม่สำเร็จ ลองเลือกข้อความแล้วคัดลอกเอง')
    }
  }, [summaryText, toast])

  return {
    people,
    items,
    charges,
    payment,
    itemValidations,
    chargeErrors,
    paymentErrors,
    result,
    itemCountByPerson,
    canCopy,
    summaryText,
    canAddPerson: people.length < MAX_PEOPLE,
    canAddItem: items.length < MAX_ITEMS,
    addPerson,
    removePerson,
    addItem,
    updateItem,
    removeItem,
    toggleParticipant,
    setAllParticipants,
    updateCharges,
    updatePayment,
    copySummary,
  }
}
