import type { ProductFilters } from '../types'

type ProductsToolbarProps = {
  filters: ProductFilters
  categories: string[]
  onFiltersChange: (partial: Partial<ProductFilters>) => void
}

export function ProductsToolbar({ filters, categories, onFiltersChange }: ProductsToolbarProps) {
  return (
    <div className="rounded-[20px] border border-[#e3ddd3] bg-white p-5 shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.7fr))]">
        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Mahsulot qidirish</span>
          <input
            value={filters.search}
            onChange={(event) => onFiltersChange({ search: event.target.value })}
            placeholder="Nomi, SKU, barcode yoki kategoriya"
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition placeholder:text-[#98a3af] focus:border-[#64bfae] focus:bg-white"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Holat</span>
          <select
            value={filters.status}
            onChange={(event) => onFiltersChange({ status: event.target.value as ProductFilters['status'] })}
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white"
          >
            <option value="all">Barcha holatlar</option>
            <option value="active">Faol</option>
            <option value="draft">Qoralama</option>
            <option value="out_of_stock">Tugagan</option>
            <option value="archived">Arxiv</option>
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Kategoriya</span>
          <select
            value={filters.category}
            onChange={(event) => onFiltersChange({ category: event.target.value })}
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white"
          >
            <option value="all">Barcha kategoriyalar</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Zaxira holati</span>
          <select
            value={filters.stock}
            onChange={(event) => onFiltersChange({ stock: event.target.value as ProductFilters['stock'] })}
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white"
          >
            <option value="all">Barcha zaxiralar</option>
            <option value="in_stock">Mavjud</option>
            <option value="low_stock">Kam qolgan</option>
            <option value="out_of_stock">Tugagan</option>
          </select>
        </label>
      </div>
    </div>
  )
}
