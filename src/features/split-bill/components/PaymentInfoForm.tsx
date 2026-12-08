import { Wallet } from 'lucide-react'
import { CollapsibleSection, Input, Select } from '../../../shared/components/ui'
import { ACCOUNT_NAME_MAX_LENGTH, BANK_NAME_MAX_LENGTH, PAYMENT_METHOD_LABELS } from '../constants'
import type { PaymentInfo, PaymentMethod, PaymentValidation } from '../types/splitBill'

interface PaymentInfoFormProps {
  payment: PaymentInfo
  errors: PaymentValidation
  onChange: (patch: Partial<PaymentInfo>) => void
}

const NUMBER_LABELS: Record<PaymentMethod, string> = {
  'promptpay-phone': 'เบอร์โทร',
  'promptpay-id': 'เลขบัตรประชาชน',
  'bank-account': 'เลขบัญชี',
}

const METHODS = Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]

export function PaymentInfoForm({ payment, errors, onChange }: PaymentInfoFormProps) {
  return (
    <CollapsibleSection title="ข้อมูลรับเงิน" icon={Wallet} hint="ไม่บังคับ · จำไว้ในเครื่องนี้เท่านั้น" defaultOpen={payment.number !== ''}>
      <div className="flex flex-col gap-3">
        <Select label="ประเภท" value={payment.method} onChange={(e) => onChange({ method: e.target.value as PaymentMethod })}>
          {METHODS.map((method) => (
            <option key={method} value={method}>
              {PAYMENT_METHOD_LABELS[method]}
            </option>
          ))}
        </Select>
        {payment.method === 'bank-account' && (
          <Input
            label="ธนาคาร"
            placeholder="เช่น กสิกรไทย"
            maxLength={BANK_NAME_MAX_LENGTH}
            value={payment.bankName}
            error={errors.bankName}
            onChange={(e) => onChange({ bankName: e.target.value })}
          />
        )}
        <Input
          label={NUMBER_LABELS[payment.method]}
          inputMode="numeric"
          value={payment.number}
          error={errors.number}
          onChange={(e) => onChange({ number: e.target.value })}
        />
        <Input
          label="ชื่อบัญชี"
          maxLength={ACCOUNT_NAME_MAX_LENGTH}
          value={payment.accountName}
          error={errors.accountName}
          onChange={(e) => onChange({ accountName: e.target.value })}
        />
      </div>
    </CollapsibleSection>
  )
}
