import { Receipt } from 'lucide-react'
import type { FeatureConfig } from '../../shared/types/feature'
import { SplitBillPage } from './lazyPages'

export const splitBillFeature: FeatureConfig = {
  id: 'split-bill',
  name: 'หารบิลให้หน่อย',
  description: 'หารค่าอาหารพร้อม VAT/Service Charge แล้วคัดลอกยอดส่งลงแชตกลุ่ม',
  icon: Receipt,
  path: '/split-bill',
  routes: [{ index: true, element: <SplitBillPage /> }],
}
