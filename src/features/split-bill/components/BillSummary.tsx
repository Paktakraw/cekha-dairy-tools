import { CheckCircle2, Copy, TriangleAlert } from 'lucide-react'
import { Button, EmptyState } from '../../../shared/components/ui'
import type { BillResult, Person } from '../types/splitBill'
import { formatSatang } from '../utils/money'
import { sharesMatchTotal } from '../utils/splitBill'

interface BillSummaryProps {
  people: Person[]
  items: { id: string; name: string }[]
  result: BillResult | null
  summaryText: string
  canCopy: boolean
  onCopy: () => void
}

function TotalRow({ label, satang, strong = false }: { label: string; satang: number; strong?: boolean }) {
  return (
    <div className={`flex justify-between text-sm ${strong ? 'font-semibold text-gray-900' : 'text-gray-600'}`}>
      <dt>{label}</dt>
      <dd>{formatSatang(satang)} บาท</dd>
    </div>
  )
}

export function BillSummary({ people, items, result, summaryText, canCopy, onCopy }: BillSummaryProps) {
  if (result === null) {
    return (
      <EmptyState
        title="ยังไม่มียอดให้แสดง"
        description="เพิ่มเพื่อนอย่างน้อย 2 คน และเมนูที่ติ๊กคนร่วมกินอย่างน้อย 1 รายการ ยอดจะขึ้นที่นี่ทันที"
      />
    )
  }

  const personById = new Map(people.map((person) => [person.id, person]))
  const itemNameById = new Map(items.map((item, index) => [item.id, item.name.trim() || `เมนูที่ ${index + 1}`]))
  const matches = sharesMatchTotal(result)

  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-lg border border-gray-200 bg-gray-50 p-4" aria-label="ยอดรวมทั้งบิล">
        <h2 className="mb-2 text-lg font-semibold text-gray-900">ยอดรวมทั้งบิล</h2>
        <dl className="flex flex-col gap-1">
          <TotalRow label="ค่าอาหาร" satang={result.foodSatang} />
          <TotalRow label="Service Charge" satang={result.serviceSatang} />
          <TotalRow label="VAT" satang={result.vatSatang} />
          <TotalRow label="ยอดสุทธิ" satang={result.totalSatang} strong />
        </dl>
        <p className={`mt-2 flex items-center gap-1 text-xs ${matches ? 'text-gray-500' : 'text-red-700'}`}>
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          ตรวจยอด: ผลรวมของทุกคน {matches ? 'ตรงกับ' : 'ไม่ตรงกับ'}ยอดสุทธิ
        </p>
      </section>

      <section className="rounded-lg border border-gray-200 bg-gray-50 p-4" aria-label="ยอดที่แต่ละคนต้องจ่าย">
        <h2 className="mb-2 text-lg font-semibold text-gray-900">ยอดต่อคน</h2>
        <ul className="flex flex-col gap-2">
          {result.shares.map((share) => {
            const person = personById.get(share.personId)
            if (person === undefined) return null
            return (
              <li key={share.personId} className="rounded-md border border-gray-200 bg-white p-3">
                <details>
                  <summary className="flex cursor-pointer items-center justify-between gap-2 text-sm font-medium text-gray-900">
                    <span>{person.name}</span>
                    <span>{formatSatang(share.totalSatang)} บาท</span>
                  </summary>
                  {share.itemIds.length === 0 ? (
                    <p className="mt-2 text-xs text-gray-500">ไม่ได้ร่วมกินเมนูไหนเลย</p>
                  ) : (
                    <div className="mt-2 text-xs text-gray-600">
                      <p>
                        อาหาร {formatSatang(share.foodSatang)} · SC {formatSatang(share.serviceSatang)} · VAT {formatSatang(share.vatSatang)}
                      </p>
                      <p className="mt-1">เมนู: {share.itemIds.map((id) => itemNameById.get(id)).join(', ')}</p>
                    </div>
                  )}
                </details>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="rounded-lg border border-gray-200 bg-gray-50 p-4" aria-label="ข้อความสรุป">
        <h2 className="mb-2 text-lg font-semibold text-gray-900">ข้อความสรุป</h2>
        <pre className="whitespace-pre-wrap rounded-md border border-gray-200 bg-white p-3 text-sm text-gray-800">{summaryText}</pre>
        {!canCopy && (
          <p className="mt-2 flex items-center gap-1 text-xs text-amber-700" role="alert">
            <TriangleAlert className="h-3.5 w-3.5" aria-hidden="true" />
            แก้รายการที่มีข้อผิดพลาดหรือยังไม่เลือกคนร่วมกินก่อน จึงจะคัดลอกได้
          </p>
        )}
        <Button onClick={onCopy} disabled={!canCopy} className="mt-3 w-full">
          <Copy className="h-4 w-4" />
          คัดลอกข้อความสรุป
        </Button>
      </section>
    </div>
  )
}
