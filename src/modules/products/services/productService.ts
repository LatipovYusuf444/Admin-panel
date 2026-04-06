import type { ProductFilters, ProductFormValues, ProductListResponse, ProductRecord } from '../types'

const STORAGE_KEY = 'erp-products-module'
const RESPONSE_DELAY = 280

function createImage(label: string, start: string, end: string) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="g" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stop-color="${start}" />
          <stop offset="100%" stop-color="${end}" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="24" fill="url(#g)" />
      <text x="50%" y="53%" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="38" font-weight="700">${label}</text>
    </svg>
  `.trim()

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

const seedProducts: ProductRecord[] = [
  {
    id: 'P-1001',
    name: 'Industrial Drill X120',
    sku: 'DRL-X120',
    barcode: '9780000001001',
    category: 'Equipment',
    price: 1890000,
    quantity: 14,
    status: 'active',
    image: createImage('DX', '#317c74', '#6dc9ab'),
    created_at: '2026-03-10T10:30:00.000Z',
    description: 'Heavy-duty drill for workshop and installation teams.',
  },
  {
    id: 'P-1002',
    name: 'Smart Sensor Hub',
    sku: 'SNS-HUB-9',
    barcode: '9780000001002',
    category: 'Electronics',
    price: 875000,
    quantity: 42,
    status: 'active',
    image: createImage('SH', '#415980', '#79a5d6'),
    created_at: '2026-03-12T08:15:00.000Z',
    description: 'IoT-ready sensor aggregation hub with multi-device support.',
  },
  {
    id: 'P-1003',
    name: 'Warehouse Label Printer',
    sku: 'WRH-LBL-4',
    barcode: '9780000001003',
    category: 'Office',
    price: 1325000,
    quantity: 6,
    status: 'draft',
    image: createImage('LP', '#8b5d40', '#d2a06d'),
    created_at: '2026-03-15T15:40:00.000Z',
    description: 'Compact thermal printer for barcode and shipping labels.',
  },
  {
    id: 'P-1004',
    name: 'Safety Helmet Pro',
    sku: 'SAFE-HLM-2',
    barcode: '9780000001004',
    category: 'Safety',
    price: 245000,
    quantity: 95,
    status: 'active',
    image: createImage('SP', '#8d6438', '#edc16d'),
    created_at: '2026-03-19T09:10:00.000Z',
    description: 'Certified industrial helmet with reinforced shell.',
  },
  {
    id: 'P-1005',
    name: 'Portable Scanner Mini',
    sku: 'SCN-MINI-8',
    barcode: '9780000001005',
    category: 'Electronics',
    price: 540000,
    quantity: 0,
    status: 'out_of_stock',
    image: createImage('PS', '#5d6476', '#adb6c6'),
    created_at: '2026-03-20T11:50:00.000Z',
    description: 'Pocket barcode scanner for field agents and couriers.',
  },
  {
    id: 'P-1006',
    name: 'Office Chair Motion',
    sku: 'CHR-MTN-3',
    barcode: '9780000001006',
    category: 'Furniture',
    price: 1499000,
    quantity: 3,
    status: 'active',
    image: createImage('OC', '#624779', '#b383d0'),
    created_at: '2026-03-23T13:25:00.000Z',
    description: 'Ergonomic office chair with mesh back and adjustable armrests.',
  },
  {
    id: 'P-1007',
    name: 'Battery Pack 20K',
    sku: 'BTP-20K-7',
    barcode: '9780000001007',
    category: 'Accessories',
    price: 320000,
    quantity: 27,
    status: 'archived',
    image: createImage('BP', '#44556a', '#6d8eb8'),
    created_at: '2026-03-25T16:00:00.000Z',
    description: 'High-capacity battery pack for mobile devices and scanners.',
  },
  {
    id: 'P-1008',
    name: 'POS Terminal Flex',
    sku: 'POS-FLX-5',
    barcode: '9780000001008',
    category: 'Retail',
    price: 2750000,
    quantity: 11,
    status: 'active',
    image: createImage('PT', '#2f6b73', '#6bc0c5'),
    created_at: '2026-03-28T07:55:00.000Z',
    description: 'Counter-ready POS terminal with touch display and printer dock.',
  },
]

function withDelay<T>(value: T) {
  return new Promise<T>((resolve) => {
    window.setTimeout(() => resolve(value), RESPONSE_DELAY)
  })
}

function readProducts() {
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (!stored) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedProducts))
    return seedProducts
  }

  try {
    return JSON.parse(stored) as ProductRecord[]
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedProducts))
    return seedProducts
  }
}

export function getProductsSnapshot() {
  return readProducts()
}

function writeProducts(products: ProductRecord[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}

function sortCategories(products: ProductRecord[]) {
  return Array.from(new Set(products.map((product) => product.category))).sort((left, right) =>
    left.localeCompare(right),
  )
}

export async function fetchProducts(filters: ProductFilters): Promise<ProductListResponse> {
  const products = readProducts()
  const normalizedSearch = filters.search.trim().toLowerCase()

  const filtered = products.filter((product) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      `${product.name} ${product.sku} ${product.barcode} ${product.category}`
        .toLowerCase()
        .includes(normalizedSearch)

    const matchesStatus = filters.status === 'all' || product.status === filters.status
    const matchesCategory = filters.category === 'all' || product.category === filters.category
    const matchesStock =
      filters.stock === 'all' ||
      (filters.stock === 'in_stock' && product.quantity > 10) ||
      (filters.stock === 'low_stock' && product.quantity > 0 && product.quantity <= 10) ||
      (filters.stock === 'out_of_stock' && product.quantity === 0)

    return matchesSearch && matchesStatus && matchesCategory && matchesStock
  })

  const sorted = [...filtered].sort(
    (left, right) => new Date(right.created_at).getTime() - new Date(left.created_at).getTime(),
  )
  const start = (filters.page - 1) * filters.pageSize
  const items = sorted.slice(start, start + filters.pageSize)
  const totalItems = sorted.length
  const totalPages = Math.max(1, Math.ceil(totalItems / filters.pageSize))

  return withDelay({
    items,
    totalItems,
    totalPages,
    categories: sortCategories(products),
  })
}

export async function createProduct(values: ProductFormValues): Promise<ProductRecord> {
  const products = readProducts()
  const product: ProductRecord = {
    id: `P-${Math.max(...products.map((item) => Number(item.id.split('-')[1])), 1000) + 1}`,
    name: values.name.trim(),
    sku: values.sku.trim(),
    barcode: values.barcode.trim(),
    category: values.category.trim(),
    price: Number(values.price),
    quantity: Number(values.quantity),
    status: values.status,
    image: values.image.trim() || createImage(values.name.slice(0, 2).toUpperCase(), '#336d65', '#74c9ac'),
    created_at: new Date().toISOString(),
    description: values.description.trim(),
  }

  writeProducts([product, ...products])
  return withDelay(product)
}

export async function updateProduct(id: string, values: ProductFormValues): Promise<ProductRecord> {
  const products = readProducts()
  const currentProduct = products.find((product) => product.id === id)

  if (!currentProduct) {
    throw new Error('Product not found')
  }

  const updatedProduct: ProductRecord = {
    ...currentProduct,
    name: values.name.trim(),
    sku: values.sku.trim(),
    barcode: values.barcode.trim(),
    category: values.category.trim(),
    price: Number(values.price),
    quantity: Number(values.quantity),
    status: values.status,
    image: values.image.trim() || currentProduct.image,
    description: values.description.trim(),
  }

  writeProducts(products.map((product) => (product.id === id ? updatedProduct : product)))
  return withDelay(updatedProduct)
}
