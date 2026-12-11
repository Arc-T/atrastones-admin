import type { Control, FieldValues, Path } from 'react-hook-form'
import { SelectField } from '@/shared/components/form'
import { useCategoryOptions } from '../categories.hooks'

interface Props<T extends FieldValues> {
  control: Control<T>
  name: Path<T>
  label: string
  /** Offer only top-level categories (used to pick a parent). */
  onlyParents?: boolean
  allowClear?: boolean
  excludeId?: number
}

export function CategorySelectField<T extends FieldValues>({ onlyParents, excludeId, ...field }: Props<T>) {
  const { data = [], isLoading } = useCategoryOptions({ onlyParents })
  return <SelectField {...field} loading={isLoading} options={data.filter((o) => o.value !== excludeId)} />
}
