import type { ReportTableColumn, ReportTableRow } from '../types'

type ReportsTableProps = {
  columns: ReportTableColumn[]
  rows: ReportTableRow[]
}

export function ReportsTable({ columns, rows }: ReportsTableProps) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-[#e3ddd3] bg-white shadow-[0_8px_28px_rgba(47,58,62,0.06)]">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-[#f5f1eb] text-left text-sm font-semibold text-[#52606d]">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="px-5 py-4">{column.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-t border-[#eee7dd] text-sm text-[#465260]">
                {columns.map((column) => (
                  <td key={column.key} className="px-5 py-4">{row[column.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
