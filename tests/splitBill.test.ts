import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { parseProfile } from '../src/features/split-bill/services/profileStorage.ts'
import type { BillItem, PaymentInfo, Person } from '../src/features/split-bill/types/splitBill.ts'
import { formatBasisPoints, formatSatang, parseBasisPoints, parseSatang } from '../src/features/split-bill/utils/money.ts'
import { chargeRates, computeBill, distribute, sharesMatchTotal } from '../src/features/split-bill/utils/splitBill.ts'
import { buildSummaryText, paymentLine } from '../src/features/split-bill/utils/summaryText.ts'
import { validateCharges, validateItem, validatePayment, validatePersonName } from '../src/features/split-bill/utils/validation.ts'

const person = (id: string, name = id): Person => ({ id, name })
const item = (id: string, price: string, participantIds: string[], name = id): BillItem => ({ id, name, price, participantIds })
const NO_CHARGES = { serviceBasisPoints: 0, vatBasisPoints: 0 }
const THAI_CHARGES = { serviceBasisPoints: 1000, vatBasisPoints: 700 }
const payment = (patch: Partial<PaymentInfo> = {}): PaymentInfo => ({ accountName: '', method: 'promptpay-phone', bankName: '', number: '', ...patch })

describe('money', () => {
  it('parseSatang แปลงบาทเป็นสตางค์ และปฏิเสธรูปแบบผิด', () => {
    assert.equal(parseSatang('120'), 12000)
    assert.equal(parseSatang('1,250.5'), 125050)
    assert.equal(parseSatang('0.05'), 5)
    assert.equal(parseSatang('1.234'), null)
    assert.equal(parseSatang('-5'), null)
    assert.equal(parseSatang(''), null)
    assert.equal(parseSatang('abc'), null)
  })

  it('parseBasisPoints แปลงเปอร์เซ็นต์เป็น basis point', () => {
    assert.equal(parseBasisPoints('7'), 700)
    assert.equal(parseBasisPoints('10.5'), 1050)
    assert.equal(parseBasisPoints('7.123'), null)
  })

  it('formatSatang / formatBasisPoints', () => {
    assert.equal(formatSatang(123456), '1,234.56')
    assert.equal(formatSatang(5), '0.05')
    assert.equal(formatSatang(0), '0.00')
    assert.equal(formatBasisPoints(700), '7')
    assert.equal(formatBasisPoints(1050), '10.5')
    assert.equal(formatBasisPoints(725), '7.25')
  })
})

describe('distribute', () => {
  it('ผลรวมเท่ายอดเสมอ และเศษสตางค์ไปที่เศษมากสุด', () => {
    assert.deepEqual(distribute(100, [1n, 1n, 1n]), [34, 33, 33])
    assert.deepEqual(distribute(10, [1n, 2n]), [3, 7])
  })

  it('น้ำหนักรวมเป็นศูนย์ได้ศูนย์ทุกคน', () => {
    assert.deepEqual(distribute(500, [0n, 0n]), [0, 0])
  })
})

describe('computeBill', () => {
  const people = [person('a'), person('b'), person('c')]

  it('หารเท่ากันเฉพาะคนที่ติ๊ก ไม่มี SC/VAT', () => {
    const result = computeBill(people, [item('x', '300', ['a', 'b', 'c']), item('y', '100', ['a'])], NO_CHARGES)
    assert.ok(result)
    assert.deepEqual(
      result.shares.map((s) => s.totalSatang),
      [20000, 10000, 10000],
    )
    assert.equal(result.totalSatang, 40000)
  })

  it('คิด SC 10% แล้ว VAT 7% จาก (อาหาร + SC)', () => {
    const result = computeBill([person('a'), person('b')], [item('x', '1000', ['a', 'b'])], THAI_CHARGES)
    assert.ok(result)
    assert.equal(result.foodSatang, 100000)
    assert.equal(result.serviceSatang, 10000)
    assert.equal(result.vatSatang, 7700)
    assert.equal(result.totalSatang, 117700)
    assert.deepEqual(
      result.shares.map((s) => s.totalSatang),
      [58850, 58850],
    )
  })

  it('SC/VAT กระจายตามสัดส่วนค่าอาหารของแต่ละคน', () => {
    const result = computeBill([person('a'), person('b')], [item('x', '300', ['a']), item('y', '100', ['b'])], THAI_CHARGES)
    assert.ok(result)
    const [a, b] = result.shares
    assert.equal(a.foodSatang, 30000)
    assert.equal(b.foodSatang, 10000)
    assert.equal(a.serviceSatang, 3000)
    assert.equal(b.serviceSatang, 1000)
    assert.equal(a.vatSatang, 2310)
    assert.equal(b.vatSatang, 770)
  })

  it('ราคาหารไม่ลงตัว (100 ÷ 3) ผลรวมต้องเท่ายอดบิล', () => {
    const result = computeBill(people, [item('x', '100', ['a', 'b', 'c'])], NO_CHARGES)
    assert.ok(result)
    assert.deepEqual(
      result.shares.map((s) => s.totalSatang),
      [3334, 3333, 3333],
    )
    assert.ok(sharesMatchTotal(result))
  })

  it('ผลรวมตรงยอดบิลเสมอ หลายชุดข้อมูลและอัตราแปลก ๆ', () => {
    const five = ['a', 'b', 'c', 'd', 'e'].map((id) => person(id))
    const sets: BillItem[][] = [
      [item('1', '199.99', ['a', 'b', 'c']), item('2', '75.5', ['b', 'd']), item('3', '0.07', ['a', 'b', 'c', 'd', 'e'])],
      [item('1', '1234.56', ['a', 'c', 'e']), item('2', '333.33', ['a', 'b', 'c', 'd', 'e']), item('3', '49', ['d'])],
      [item('1', '0.01', ['a', 'b']), item('2', '0.01', ['c', 'd', 'e'])],
    ]
    for (const items of sets) {
      for (const rates of [NO_CHARGES, THAI_CHARGES, { serviceBasisPoints: 1250, vatBasisPoints: 333 }]) {
        const result = computeBill(five, items, rates)
        assert.ok(result)
        assert.ok(sharesMatchTotal(result))
        const foodParts = result.shares.reduce((sum, s) => sum + s.foodSatang, 0)
        assert.equal(foodParts, result.foodSatang)
      }
    }
  })

  it('SC/VAT เป็น 0 = ยอดเท่าค่าอาหาร', () => {
    const result = computeBill(people, [item('x', '90', ['a', 'b', 'c'])], NO_CHARGES)
    assert.ok(result)
    assert.equal(result.serviceSatang, 0)
    assert.equal(result.vatSatang, 0)
    assert.equal(result.totalSatang, 9000)
  })

  it('เมนูที่ไม่มีคนติ๊กหรือราคาผิดถูกข้ามและรายงานใน ignoredItemIds', () => {
    const result = computeBill(people, [item('x', '100', ['a', 'b']), item('y', '50', []), item('z', 'abc', ['a'])], NO_CHARGES)
    assert.ok(result)
    assert.deepEqual(result.ignoredItemIds, ['y', 'z'])
    assert.equal(result.totalSatang, 10000)
  })

  it('คนที่ไม่ได้ติ๊กเมนูใดได้ 0', () => {
    const result = computeBill(people, [item('x', '100', ['a', 'b'])], THAI_CHARGES)
    assert.ok(result)
    assert.equal(result.shares[2].totalSatang, 0)
    assert.deepEqual(result.shares[2].itemIds, [])
  })

  it('คนติ๊กเมนูอยู่คนเดียวจ่ายเต็ม', () => {
    const result = computeBill(people, [item('x', '250.25', ['b'])], NO_CHARGES)
    assert.ok(result)
    assert.equal(result.shares[1].totalSatang, 25025)
  })

  it('ผู้ร่วมที่ไม่อยู่ในรายชื่อแล้ว (ถูกลบ) ไม่ถูกนับ', () => {
    const result = computeBill([person('a'), person('b')], [item('x', '100', ['a', 'b', 'gone'])], NO_CHARGES)
    assert.ok(result)
    assert.deepEqual(
      result.shares.map((s) => s.totalSatang),
      [5000, 5000],
    )
  })

  it('น้อยกว่า 2 คน หรือไม่มีเมนูที่นับได้ = null', () => {
    assert.equal(computeBill([person('a')], [item('x', '100', ['a'])], NO_CHARGES), null)
    assert.equal(computeBill(people, [], NO_CHARGES), null)
    assert.equal(computeBill(people, [item('x', '100', [])], NO_CHARGES), null)
  })

  it('chargeRates: ปิดสวิตช์ = 0 และค่าผิดรูปแบบ = 0', () => {
    assert.deepEqual(chargeRates({ serviceEnabled: false, servicePercent: '10', vatEnabled: true, vatPercent: '7' }), {
      serviceBasisPoints: 0,
      vatBasisPoints: 700,
    })
    assert.deepEqual(chargeRates({ serviceEnabled: true, servicePercent: 'x', vatEnabled: true, vatPercent: '7.5' }), {
      serviceBasisPoints: 0,
      vatBasisPoints: 750,
    })
  })
})

describe('validation', () => {
  it('validatePersonName: ว่าง ยาวเกิน ซ้ำ', () => {
    const people = [person('a', 'สมชาย')]
    assert.ok(validatePersonName('  ', people))
    assert.ok(validatePersonName('ก'.repeat(31), people))
    assert.ok(validatePersonName(' สมชาย ', people))
    assert.equal(validatePersonName('สมหญิง', people), undefined)
  })

  it('validatePersonName: ไม่สนตัวพิมพ์เล็กใหญ่', () => {
    assert.ok(validatePersonName('BOB', [person('a', 'bob')]))
  })

  it('validateItem: แถวว่างไม่มี error, ราคาผิดมี error, ไม่ติ๊กใครเตือน', () => {
    const known = new Set(['a'])
    assert.equal(validateItem(item('x', '', ['a'], ''), known).blank, true)
    assert.ok(validateItem(item('x', '', ['a'], 'ต้มยำ'), known).errors.price)
    assert.ok(validateItem(item('x', '0', ['a']), known).errors.price)
    assert.ok(validateItem(item('x', '1000000.01', ['a']), known).errors.price)
    assert.equal(validateItem(item('x', '1000000', ['a']), known).errors.price, undefined)
    assert.equal(validateItem(item('x', '10', []), known).noParticipants, true)
    assert.equal(validateItem(item('x', '10', ['gone']), known).noParticipants, true)
  })

  it('validateCharges: เฉพาะที่เปิดอยู่ถูกตรวจ และไม่เกิน 100', () => {
    const base = { serviceEnabled: true, servicePercent: '101', vatEnabled: false, vatPercent: 'x' }
    const result = validateCharges(base)
    assert.ok(result.servicePercent)
    assert.equal(result.vatPercent, undefined)
    assert.equal(validateCharges({ ...base, servicePercent: '100' }).servicePercent, undefined)
  })

  it('validatePayment: ตรวจรูปแบบตามประเภท และเว้นว่างได้', () => {
    assert.deepEqual(validatePayment(payment()), {})
    assert.equal(validatePayment(payment({ number: '081-234-5678' })).number, undefined)
    assert.ok(validatePayment(payment({ number: '12345' })).number)
    assert.equal(validatePayment(payment({ method: 'promptpay-id', number: '1234567890123' })).number, undefined)
    assert.ok(validatePayment(payment({ method: 'promptpay-id', number: '123' })).number)
    assert.equal(validatePayment(payment({ method: 'bank-account', number: '123-4-56789-0' })).number, undefined)
    assert.ok(validatePayment(payment({ method: 'bank-account', number: '12' })).number)
  })
})

describe('summaryText', () => {
  const people = [person('a', 'สมชาย'), person('b', 'สมหญิง'), person('c', 'ไม่ได้กิน')]
  const items = [item('x', '1000', ['a', 'b'])]

  it('มียอดรวม ป้าย SC/VAT ยอดต่อคน (ไม่รวมคนที่ไม่ได้กิน) และข้อมูลรับเงิน', () => {
    const result = computeBill(people, items, THAI_CHARGES)
    assert.ok(result)
    const text = buildSummaryText(people, result, THAI_CHARGES, payment({ number: '0812345678', accountName: 'สมศรี' }))
    assert.match(text, /ยอดรวม 1,177\.00 บาท \(รวม SC 10% \+ VAT 7%\)/)
    assert.match(text, /สมชาย: 588\.50 บาท/)
    assert.match(text, /สมหญิง: 588\.50 บาท/)
    assert.doesNotMatch(text, /ไม่ได้กิน/)
    assert.match(text, /โอนที่: พร้อมเพย์ 081-234-5678 \(สมศรี\)/)
  })

  it('ไม่มีข้อมูลรับเงิน = ไม่มีบรรทัดโอนที่ และไม่มีป้ายเมื่อ SC/VAT เป็น 0', () => {
    const result = computeBill(people, items, NO_CHARGES)
    assert.ok(result)
    const text = buildSummaryText(people, result, NO_CHARGES, payment())
    assert.doesNotMatch(text, /โอนที่/)
    assert.match(text, /ยอดรวม 1,000\.00 บาท\n/)
  })

  it('paymentLine: เลขบัตรและบัญชีธนาคาร', () => {
    assert.equal(paymentLine(payment({ method: 'promptpay-id', number: '1234567890123' })), 'โอนที่: พร้อมเพย์ 1-2345-67890-12-3')
    assert.equal(
      paymentLine(payment({ method: 'bank-account', bankName: 'กสิกร', number: '123-4-56789-0' })),
      'โอนที่: บัญชี กสิกร 1234567890',
    )
    assert.equal(paymentLine(payment()), null)
  })
})

describe('parseProfile', () => {
  it('ข้อมูลเสียหายหรือไม่มี = ค่าว่าง', () => {
    assert.deepEqual(parseProfile(null).names, [])
    assert.deepEqual(parseProfile('{bad').names, [])
    assert.deepEqual(parseProfile('123').names, [])
  })

  it('อ่านชื่อและข้อมูลรับเงิน ตัดค่าที่ผิดชนิดทิ้ง', () => {
    const profile = parseProfile(
      JSON.stringify({ names: ['ก', 5, 'ข'], payment: { accountName: 'ค', method: 'bank-account', bankName: 7, number: '1' } }),
    )
    assert.deepEqual(profile.names, ['ก', 'ข'])
    assert.equal(profile.payment.method, 'bank-account')
    assert.equal(profile.payment.bankName, '')
    assert.equal(profile.payment.accountName, 'ค')
  })

  it('method ที่ไม่รู้จักใช้ค่าเริ่มต้น', () => {
    assert.equal(parseProfile(JSON.stringify({ names: [], payment: { method: 'x' } })).payment.method, 'promptpay-phone')
  })
})
