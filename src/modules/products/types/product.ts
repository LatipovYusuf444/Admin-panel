export type ProductStatus = 'active' | 'draft' | 'out_of_stock' | 'archived'

export type ProductRecord = {
  id: string
  name: string
  sku: string
  barcode: string
  category: string
  price: number
  quantity: number
  status: ProductStatus
  image: string
  created_at: string
  description: string
}

export type ProductFilters = {
  search: string
  status: 'all' | ProductStatus
  category: 'all' | string
  stock: 'all' | 'in_stock' | 'low_stock' | 'out_of_stock'
  page: number
  pageSize: number
}

export type ProductFormValues = {
  name: string
  sku: string
  barcode: string
  category: string
  price: string
  quantity: string
  status: ProductStatus
  image: string
  description: string
}

export type ProductListResponse = {
  items: ProductRecord[]
  totalItems: number
  totalPages: number
  categories: string[]
}
