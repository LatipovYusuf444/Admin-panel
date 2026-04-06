import { StockStatusBadge } from './StockStatusBadge'
import type { WarehouseRecord } from '../types'

type WarehouseTableProps = {
  rows: WarehouseRecord[]
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('uz-UZ', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value))
}

export function WarehouseTable({ rows }: WarehouseTableProps) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-[#e3ddd3] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-[#f5f1eb] text-left text-sm font-semibold text-[#52606d]">
            <tr>
              <th className="px-5 py-4">Mahsulot</th>
              <th className="px-5 py-4">SKU / Barcode</th>
              <th className="px-5 py-4">Kategoriya</th>
              <th className="px-5 py-4">Mavjud</th>
              <th className="px-5 py-4">Band</th>
              <th className="px-5 py-4">Lokatsiya</th>
              <th className="px-5 py-4">Holat</th>
              <th className="px-5 py-4">Yangilangan</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-[#eee7dd] text-sm text-[#465260]">
                <td className="px-5 py-4">
                  <div className="font-semibold text-[#34414f]">{row.productName}</div>
                </td>
                <td className="px-5 py-4">
                  <div className="font-medium">{row.sku}</div>
                  <div className="mt-1 text-xs text-[#8b95a1]">{row.barcode}</div>
                </td>
                <td className="px-5 py-4">{row.category}</td>
                <td className="px-5 py-4 font-semibold text-[#2d6a63]">{row.availableQuantity}</td>
                <td className="px-5 py-4 text-[#6b7480]">{row.reservedQuantity}</td>
                <td className="px-5 py-4">{row.location}</td>
                <td className="px-5 py-4"><StockStatusBadge status={row.status} /></td>
                <td className="px-5 py-4 text-[#6b7480]">{formatDate(row.updatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
