import type { AttributeType } from './attributes.types'

export const ATTRIBUTE_TYPE_LABELS: Record<AttributeType, string> = {
  TEXT: 'متن',
  NUMBER: 'عدد صحیح',
  DECIMAL: 'عدد اعشاری',
  SELECT: 'تک‌انتخابی',
  MULTISELECT: 'چندانتخابی',
}

export const ATTRIBUTE_TYPE_OPTIONS = Object.entries(ATTRIBUTE_TYPE_LABELS).map(([value, label]) => ({ value, label }))
