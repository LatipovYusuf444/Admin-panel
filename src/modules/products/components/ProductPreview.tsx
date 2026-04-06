import { ProductImage } from './ProductImage'
import { ProductStatusBadge } from './ProductStatusBadge'
import type { ProductRecord } from '../types'

type ProductPreviewProps = {
  product: ProductRecord | null
  onEdit: (product: ProductRecord) => void
  onAddProduct: () => void
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price / 12500)
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(new Date(value))
}

export function ProductPreview({ product, onEdit, onAddProduct }: ProductPreviewProps) {
  if (!product) {
    return (
      <div className="rounded-[20px] border border-[#e3ddd3] bg-white p-6 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
        <h3 className="text-lg font-semibold text-[#34414f]">Mahsulot ko'rinishi</h3>
        <p className="mt-2 text-sm leading-6 text-[#6d7783]">
          Jadvaldan biror mahsulotni tanlang yoki yangi mahsulot qo&apos;shib preview panelni to&apos;ldiring.
        </p>
        <button
          type="button"
          onClick={onAddProduct}
          className="mt-5 rounded-[12px] bg-[#36b7a9] px-4 py-3 text-sm font-semibold text-white transition hover:brightness-105"
        >
          Mahsulot qo'shish
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-[20px] border border-[#e3ddd3] bg-white p-6 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <ProductImage src={product.image} alt={product.name} />
          <div>
            <h3 className="text-lg font-semibold text-[#34414f]">{product.name}</h3>
            <p className="mt-1 text-sm text-[#7a8592]">{product.id}</p>
          </div>
        </div>

        <ProductStatusBadge status={product.status} />
      </div>

      <p className="mt-5 text-sm leading-6 text-[#5f6b78]">{product.description}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <InfoItem label="Kategoriya" value={product.category} />
        <InfoItem label="Narx" value={formatPrice(product.price)} />
        <InfoItem label="SKU" value={product.sku} />
        <InfoItem label="Barcode" value={product.barcode} />
        <InfoItem label="Zaxira" value={`${product.quantity} dona`} />
        <InfoItem label="Yaratilgan" value={formatDate(product.created_at)} />
      </div>

      <button
        type="button"
        onClick={() => onEdit(product)}
        className="mt-6 w-full rounded-[12px] bg-[#eef8f5] px-4 py-3 text-sm font-semibold text-[#2f877d] transition hover:bg-[#e3f4ef]"
      >
        Shu mahsulotni tahrirlash
      </button>
    </div>
  )
}

type InfoItemProps = {
  label: string
  value: string
}

function InfoItem({ label, value }: InfoItemProps) {
  return (
    <div className="rounded-[16px] bg-[#f7f4ef] px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8a95a1]">{label}</p>
      <p className="mt-2 text-sm font-medium text-[#34414f]">{value}</p>
    </div>
  )
}
