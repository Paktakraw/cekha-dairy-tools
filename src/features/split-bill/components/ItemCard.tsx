import { AlertTriangle, Trash2 } from 'lucide-react'
import { Button, IconButton, Input } from '../../../shared/components/ui'
import { ITEM_NAME_MAX_LENGTH } from '../constants'
import type { BillItem, ItemValidation, Person } from '../types/splitBill'

interface ItemCardProps {
  item: BillItem
  index: number
  people: Person[]
  validation: ItemValidation
  onChange: (patch: Partial<Pick<BillItem, 'name' | 'price'>>) => void
  onToggle: (personId: string) => void
  onSetAll: (everyone: boolean) => void
  onRemove: () => void
}

export function ItemCard({ item, index, people, validation, onChange, onToggle, onSetAll, onRemove }: ItemCardProps) {
  return (
    <section className="rounded-lg border border-gray-200 bg-white p-3" aria-label={`เมนูที่ ${index + 1}`}>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">เมนูที่ {index + 1}</h3>
        <IconButton icon={Trash2} size="sm" tone="danger" label={`ลบเมนูที่ ${index + 1}`} onClick={onRemove} />
      </div>
      <div className="grid grid-cols-[1fr_8rem] gap-2">
        <Input
          label="ชื่อเมนู"
          placeholder="เช่น หมูสามชั้น"
          maxLength={ITEM_NAME_MAX_LENGTH}
          value={item.name}
          error={validation.errors.name}
          onChange={(e) => onChange({ name: e.target.value })}
        />
        <Input
          label="ราคารวม (บาท)"
          inputMode="decimal"
          placeholder="0.00"
          value={item.price}
          error={validation.errors.price}
          onChange={(e) => onChange({ price: e.target.value })}
        />
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-gray-700">ใครร่วมกิน</span>
        <div className="flex gap-1">
          <Button variant="secondary" size="sm" onClick={() => onSetAll(true)} disabled={people.length === 0}>
            ทุกคน
          </Button>
          <Button variant="secondary" size="sm" onClick={() => onSetAll(false)} disabled={people.length === 0}>
            ล้าง
          </Button>
        </div>
      </div>
      {people.length === 0 ? (
        <p className="mt-2 text-xs text-gray-500">เพิ่มรายชื่อเพื่อนก่อน แล้วจึงติ๊กได้</p>
      ) : (
        <div className="mt-2 flex flex-wrap gap-2">
          {people.map((person) => (
            <label
              key={person.id}
              className="flex cursor-pointer items-center gap-1.5 rounded-md border border-gray-300 bg-gray-50 px-2 py-1 text-sm text-gray-800 has-[:checked]:border-gray-900 has-[:checked]:bg-gray-900 has-[:checked]:text-white"
            >
              <input
                type="checkbox"
                className="h-3.5 w-3.5 accent-gray-900"
                checked={item.participantIds.includes(person.id)}
                onChange={() => onToggle(person.id)}
              />
              {person.name}
            </label>
          ))}
        </div>
      )}
      {validation.noParticipants && (
        <p className="mt-2 flex items-center gap-1 text-xs text-amber-700" role="alert">
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          ยังไม่ได้เลือกคนร่วมกิน เมนูนี้จะไม่ถูกนำไปคำนวณ
        </p>
      )}
    </section>
  )
}
