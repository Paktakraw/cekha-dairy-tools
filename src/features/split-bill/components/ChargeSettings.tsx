import { Percent } from 'lucide-react'
import { Input } from '../../../shared/components/ui'
import type { ChargeSettings as ChargeSettingsValue, ChargeValidation } from '../types/splitBill'

interface ChargeSettingsProps {
  charges: ChargeSettingsValue
  errors: ChargeValidation
  onChange: (patch: Partial<ChargeSettingsValue>) => void
}

interface ChargeRowProps {
  title: string
  enabled: boolean
  percent: string
  error?: string
  onToggle: (enabled: boolean) => void
  onPercent: (percent: string) => void
}

function ChargeRow({ title, enabled, percent, error, onToggle, onPercent }: ChargeRowProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="flex items-center gap-2 text-sm font-medium text-gray-800">
        <input type="checkbox" className="h-4 w-4 accent-gray-900" checked={enabled} onChange={(e) => onToggle(e.target.checked)} />
        {title}
      </label>
      <Input label="เปอร์เซ็นต์ (%)" inputMode="decimal" value={percent} error={error} disabled={!enabled} onChange={(e) => onPercent(e.target.value)} />
    </div>
  )
}

export function ChargeSettings({ charges, errors, onChange }: ChargeSettingsProps) {
  return (
    <section className="rounded-lg border border-gray-200 bg-gray-50 p-4" aria-label="VAT และ Service Charge">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-900">
        <Percent className="h-5 w-5 text-gray-700" aria-hidden="true" />
        VAT และ Service Charge
      </h2>
      <div className="grid grid-cols-2 gap-3">
        <ChargeRow
          title="Service Charge"
          enabled={charges.serviceEnabled}
          percent={charges.servicePercent}
          error={errors.servicePercent}
          onToggle={(serviceEnabled) => onChange({ serviceEnabled })}
          onPercent={(servicePercent) => onChange({ servicePercent })}
        />
        <ChargeRow
          title="VAT"
          enabled={charges.vatEnabled}
          percent={charges.vatPercent}
          error={errors.vatPercent}
          onToggle={(vatEnabled) => onChange({ vatEnabled })}
          onPercent={(vatPercent) => onChange({ vatPercent })}
        />
      </div>
      <p className="mt-3 text-xs text-gray-500">ราคาเมนูเป็นราคาก่อน VAT/SC โดย VAT คิดจาก (ค่าอาหาร + Service Charge)</p>
    </section>
  )
}
