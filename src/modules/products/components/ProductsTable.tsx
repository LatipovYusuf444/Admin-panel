import { ProductImage } from './ProductImage'
import { ProductStatusBadge } from './ProductStatusBadge'
import type { ProductRecord } from '../types'

type ProductsTableProps = {
  products: ProductRecord[]
  selectedProductId: string | null
  onView: (product: ProductRecord) => void
  onEdit: (product: ProductRecord) => void
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price / 12500)
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-US', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value))
}

export function ProductsTable({ products, selectedProductId, onView, onEdit }: ProductsTableProps) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-[#e3ddd3] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-[#f5f1eb] text-left text-sm font-semibold text-[#52606d]">
            <tr>
              <th className="px-5 py-4">Mahsulot</th>
              <th className="px-5 py-4">SKU / Barcode</th>
              <th className="px-5 py-4">Kategoriya</th>
              <th className="px-5 py-4">Narx</th>
              <th className="px-5 py-4">Zaxira</th>
              <th className="px-5 py-4">Holat</th>
              <th className="px-5 py-4">Yaratilgan</th>
              <th className="px-5 py-4 text-right">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const isSelected = selectedProductId === product.id

              return (
                <tr
                  key={product.id}
                  className={`border-t border-[#eee7dd] text-sm text-[#465260] transition ${
                    isSelected ? 'bg-[#f7fbfa]' : 'bg-white hover:bg-[#fcfbf8]'
                  }`}
                >
                  <td className="px-5 py-4">
                    <button type="button" onClick={() => onView(product)} className="flex items-center gap-3 text-left">
                      <ProductImage src={product.image} alt={product.name} />
                      <div>
                        <div className="font-semibold text-[#34414f]">{product.name}</div>
                        <div className="mt-1 text-xs text-[#7a8592]">{product.id}</div>
                      </div>
                    </button>
                  </td>
                  <td className="px-5 py-4 text-[#5c6671]">
                    <div className="font-medium">{product.sku}</div>
                    <div className="mt-1 text-xs text-[#8b95a1]">{product.barcode}</div>
                  </td>
                  <td className="px-5 py-4">{product.category}</td>
                  <td className="px-5 py-4 font-medium text-[#34414f]">{formatPrice(product.price)}</td>
                  <td className="px-5 py-4">
                    <span className={`font-medium ${product.quantity === 0 ? 'text-rose-600' : product.quantity <= 10 ? 'text-amber-600' : 'text-emerald-700'}`}>
                      {product.quantity} dona
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <ProductStatusBadge status={product.status} />
                  </td>
                  <td className="px-5 py-4 text-[#6a7480]">{formatDate(product.created_at)}</td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onView(product)}
                        className="rounded-[10px] border border-[#dfe5df] px-3 py-2 text-xs font-semibold text-[#47616a] transition hover:border-[#b9d8d0] hover:bg-[#eff8f5]"
                      >
                        Ko'rish
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(product)}
                        className="rounded-[10px] bg-[#36b7a9] px-3 py-2 text-xs font-semibold text-white transition hover:brightness-105"
                      >
                        Tahrirlash
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
