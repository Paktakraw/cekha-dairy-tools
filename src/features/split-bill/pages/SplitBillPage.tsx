import { Plus } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '../../../shared/components/layout/PageHeader'
import { Button, ConfirmDialog, EmptyState } from '../../../shared/components/ui'
import { BillSummary } from '../components/BillSummary'
import { ChargeSettings } from '../components/ChargeSettings'
import { ItemCard } from '../components/ItemCard'
import { PaymentInfoForm } from '../components/PaymentInfoForm'
import { PeopleEditor } from '../components/PeopleEditor'
import { MAX_ITEMS } from '../constants'
import { useSplitBill } from '../hooks/useSplitBill'
import type { Person } from '../types/splitBill'

export default function SplitBillPage() {
  const bill = useSplitBill()
  const [personToRemove, setPersonToRemove] = useState<Person | null>(null)
  const [itemIdToRemove, setItemIdToRemove] = useState<string | null>(null)

  function requestRemovePerson(person: Person) {
    if (bill.itemCountByPerson[person.id] > 0) setPersonToRemove(person)
    else bill.removePerson(person.id)
  }

  function confirmRemovePerson() {
    if (personToRemove !== null) bill.removePerson(personToRemove.id)
    setPersonToRemove(null)
  }

  function confirmRemoveItem() {
    if (itemIdToRemove !== null) bill.removeItem(itemIdToRemove)
    setItemIdToRemove(null)
  }

  return (
    <>
      <PageHeader maxWidth="max-w-5xl">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-xl font-semibold text-gray-900">หารบิลให้หน่อย</h1>
          <Button onClick={bill.addItem} disabled={!bill.canAddItem} title={bill.canAddItem ? undefined : `เพิ่มได้สูงสุด ${MAX_ITEMS} เมนู`}>
            <Plus className="h-4 w-4" />
            เพิ่มเมนู
          </Button>
        </div>
      </PageHeader>
      <div className="mx-auto mt-4 grid max-w-5xl gap-4 lg:grid-cols-2 lg:items-start">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-gray-600">
            ใส่ชื่อเพื่อน เพิ่มเมนูพร้อมติ๊กว่าใครร่วมกิน แล้วคัดลอกยอดไปส่งลงแชตกลุ่ม (ข้อมูลบิลไม่ถูกบันทึก จำเฉพาะรายชื่อและข้อมูลรับเงินในเครื่องนี้)
          </p>
          <PeopleEditor people={bill.people} canAdd={bill.canAddPerson} onAdd={bill.addPerson} onRemove={requestRemovePerson} />
          {bill.items.length === 0 ? (
            <EmptyState
              title="ยังไม่มีเมนู"
              description="กด “เพิ่มเมนู” เพื่อกรอกชื่อและราคา"
              action={
                <Button onClick={bill.addItem}>
                  <Plus className="h-4 w-4" />
                  เพิ่มเมนู
                </Button>
              }
            />
          ) : (
            <div className="flex flex-col gap-3">
              {bill.items.map((item, index) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  index={index}
                  people={bill.people}
                  validation={bill.itemValidations[item.id]}
                  onChange={(patch) => bill.updateItem(item.id, patch)}
                  onToggle={(personId) => bill.toggleParticipant(item.id, personId)}
                  onSetAll={(everyone) => bill.setAllParticipants(item.id, everyone)}
                  onRemove={() => setItemIdToRemove(item.id)}
                />
              ))}
            </div>
          )}
          <ChargeSettings charges={bill.charges} errors={bill.chargeErrors} onChange={bill.updateCharges} />
          <PaymentInfoForm payment={bill.payment} errors={bill.paymentErrors} onChange={bill.updatePayment} />
        </div>
        <div className="lg:sticky lg:top-20">
          <BillSummary
            people={bill.people}
            items={bill.items}
            result={bill.result}
            summaryText={bill.summaryText}
            canCopy={bill.canCopy}
            onCopy={bill.copySummary}
          />
        </div>
      </div>
      <ConfirmDialog
        open={personToRemove !== null}
        title="ลบเพื่อน"
        message={`ลบ ${personToRemove?.name ?? ''} ออกจากรายชื่อและทุกเมนูที่ติ๊กไว้ใช่ไหม`}
        onConfirm={confirmRemovePerson}
        onCancel={() => setPersonToRemove(null)}
      />
      <ConfirmDialog
        open={itemIdToRemove !== null}
        title="ลบเมนู"
        message="ลบเมนูนี้ใช่ไหม"
        onConfirm={confirmRemoveItem}
        onCancel={() => setItemIdToRemove(null)}
      />
    </>
  )
}
