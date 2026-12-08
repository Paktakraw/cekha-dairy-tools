export const MIN_PEOPLE_TO_SPLIT = 2
export const MAX_PEOPLE = 20
export const MAX_ITEMS = 50
export const PERSON_NAME_MAX_LENGTH = 30
export const ITEM_NAME_MAX_LENGTH = 50
export const PRICE_MAX_SATANG = 100_000_000
export const PERCENT_MAX_BASIS_POINTS = 10_000
export const DEFAULT_SERVICE_PERCENT = '10'
export const DEFAULT_VAT_PERCENT = '7'
export const BANK_NAME_MAX_LENGTH = 40
export const ACCOUNT_NAME_MAX_LENGTH = 60
export const PROFILE_STORAGE_KEY = 'split-bill-profile'

export const PAYMENT_METHOD_LABELS = {
  'promptpay-phone': 'พร้อมเพย์เบอร์โทร',
  'promptpay-id': 'พร้อมเพย์เลขบัตรประชาชน',
  'bank-account': 'เลขบัญชีธนาคาร',
} as const
