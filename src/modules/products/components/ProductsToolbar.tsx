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
          <span className="text-sm font-medium text-[#55606d]">Search products</span>
          <input
            value={filters.search}
            onChange={(event) => onFiltersChange({ search: event.target.value })}
            placeholder="Name, SKU, barcode or category"
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition placeholder:text-[#98a3af] focus:border-[#64bfae] focus:bg-white"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Status</span>
          <select
            value={filters.status}
            onChange={(event) => onFiltersChange({ status: event.target.value as ProductFilters['status'] })}
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white"
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="out_of_stock">Out of stock</option>
            <option value="archived">Archived</option>
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Category</span>
          <select
            value={filters.category}
            onChange={(event) => onFiltersChange({ category: event.target.value })}
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white"
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-[#55606d]">Stock state</span>
          <select
            value={filters.stock}
            onChange={(event) => onFiltersChange({ stock: event.target.value as ProductFilters['stock'] })}
            className="w-full rounded-[14px] border border-[#e6dfd5] bg-[#f9f7f3] px-4 py-3 text-[#44505d] outline-none transition focus:border-[#64bfae] focus:bg-white"
          >
            <option value="all">All stock</option>
            <option value="in_stock">In stock</option>
            <option value="low_stock">Low stock</option>
            <option value="out_of_stock">Out of stock</option>
          </select>
        </label>
      </div>
    </div>
  )
}
