import type { FormEvent, ReactNode } from 'react'
import { useEffect, useMemo, useState } from 'react'

import type { ProductFormValues, ProductRecord } from '../types'

type ProductFormProps = {
  mode: 'create' | 'edit'
  product?: ProductRecord | null
  submitting: boolean
  onCancel: () => void
  onSubmit: (values: ProductFormValues) => Promise<void>
}

function buildInitialValues(product?: ProductRecord | null): ProductFormValues {
  return {
    name: product?.name ?? '',
    sku: product?.sku ?? '',
    barcode: product?.barcode ?? '',
    category: product?.category ?? '',
    price: product ? String(product.price) : '',
    quantity: product ? String(product.quantity) : '',
    status: product?.status ?? 'draft',
    image: product?.image ?? '',
    description: product?.description ?? '',
  }
}

export function ProductForm({ mode, product, submitting, onCancel, onSubmit }: ProductFormProps) {
  const [values, setValues] = useState<ProductFormValues>(() => buildInitialValues(product))
  const [errors, setErrors] = useState<Partial<Record<keyof ProductFormValues, string>>>({})
  const title = useMemo(() => (mode === 'create' ? "Mahsulot qo'shish" : 'Mahsulotni tahrirlash'), [mode])

  useEffect(() => {
    setValues(buildInitialValues(product))
    setErrors({})
  }, [mode, product])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: Partial<Record<keyof ProductFormValues, string>> = {}

    if (!values.name.trim()) nextErrors.name = 'Mahsulot nomi majburiy'
    if (!values.sku.trim()) nextErrors.sku = 'SKU kiritilishi shart'
    if (!values.barcode.trim()) nextErrors.barcode = 'Barcode kiritilishi shart'
    if (!values.category.trim()) nextErrors.category = 'Kategoriya majburiy'
    if (!values.price.trim() || Number(values.price) <= 0) nextErrors.price = "To'g'ri narx kiriting"
    if (values.quantity.trim() === '' || Number(values.quantity) < 0) nextErrors.quantity = "Miqdor 0 yoki undan katta bo'lishi kerak"

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    await onSubmit(values)
  }

  const setField = <Field extends keyof ProductFormValues>(field: Field, value: ProductFormValues[Field]) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  return (
    <div className="rounded-[20px] border border-[#e3ddd3] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="border-b border-[#ece6dc] px-5 py-4">
        <h3 className="text-lg font-semibold text-[#34414f]">{title}</h3>
        <p className="mt-1 text-sm text-[#6d7783]">
          {mode === 'create' ? 'Yangi mahsulot ma&apos;lumotlarini kiriting.' : 'Mahsulot ma&apos;lumotlarini yangilang.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 px-5 py-5">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Nomi" error={errors.name}>
            <input value={values.name} onChange={(event) => setField('name', event.target.value)} className={inputClassName} />
          </Field>
          <Field label="Kategoriya" error={errors.category}>
            <input value={values.category} onChange={(event) => setField('category', event.target.value)} className={inputClassName} />
          </Field>
          <Field label="SKU" error={errors.sku}>
            <input value={values.sku} onChange={(event) => setField('sku', event.target.value)} className={inputClassName} />
          </Field>
          <Field label="Barcode" error={errors.barcode}>
            <input value={values.barcode} onChange={(event) => setField('barcode', event.target.value)} className={inputClassName} />
          </Field>
          <Field label="Narx" error={errors.price}>
            <input value={values.price} onChange={(event) => setField('price', event.target.value)} className={inputClassName} inputMode="decimal" />
          </Field>
          <Field label="Miqdor" error={errors.quantity}>
            <input value={values.quantity} onChange={(event) => setField('quantity', event.target.value)} className={inputClassName} inputMode="numeric" />
          </Field>
          <Field label="Holat">
            <select value={values.status} onChange={(event) => setField('status', event.target.value as ProductFormValues['status'])} className={inputClassName}>
              <option value="active">Faol</option>
              <option value="draft">Qoralama</option>
              <option value="out_of_stock">Tugagan</option>
              <option value="archived">Arxiv</option>
            </select>
          </Field>
          <Field label="Rasm manzili yoki data URI">
            <input value={values.image} onChange={(event) => setField('image', event.target.value)} className={inputClassName} />
          </Field>
        </div>

        <Field label="Tavsif">
          <textarea
            value={values.description}
            onChange={(event) => setField('description', event.target.value)}
            rows={4}
            className={`${inputClassName} resize-none`}
          />
        </Field>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button type="button" onClick={onCancel} className="rounded-[12px] border border-[#e2dbd0] px-4 py-3 text-sm font-semibold text-[#55606d]">
            Bekor qilish
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-[12px] bg-[#36b7a9] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? 'Saqlanmoqda...' : mode === 'create' ? "Mahsulot qo'shish" : "O'zgarishlarni saqlash"}
          </button>
        </div>
      </form>
    </div>
  )
}

type FieldProps = {
  label: string
  error?: string
  children: ReactNode
}

function Field({ label, error, children }: FieldProps) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-medium text-[#55606d]">{label}</span>
      {children}
      {error ? <span className="text-xs font-medium text-rose-600">{error}</span> : null}
    </label>
  )
}

const inputClassName =
  'w-full rounded-[14px] border border-[#e6dfd5] bg-[#faf8f4] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white'
