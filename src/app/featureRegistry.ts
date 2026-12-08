import { calorieFeature } from '../features/calorie'
import { expiryTrackerFeature } from '../features/expiry-tracker'
import { financeFeature } from '../features/finance'
import { luckyColorFeature } from '../features/lucky-color'
import { randomizerFeature } from '../features/randomizer'
import { splitBillFeature } from '../features/split-bill'
import { sizeConverterFeature } from '../features/size-converter'
import { moodFeature } from '../features/mood'
import { todoFeature } from '../features/todo'
import { unitPriceFeature } from '../features/unit-price'
import type { FeatureConfig } from '../shared/types/feature'

/** เพิ่มฟีเจอร์ใหม่ = ลงทะเบียนที่นี่ที่เดียว Sidebar, Portal และ Router สร้างจากรายการนี้ */
export const featureRegistry: FeatureConfig[] = [todoFeature, randomizerFeature, financeFeature, calorieFeature, unitPriceFeature, expiryTrackerFeature, sizeConverterFeature, moodFeature, luckyColorFeature, splitBillFeature]
