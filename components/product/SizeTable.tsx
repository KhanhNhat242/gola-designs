import { sizeChart, sizeChartIsPlaceholder } from '@/data/size-chart'

/** F-03: bảng số đo (cm / kg). */
export default function SizeTable({ compact = false }: { compact?: boolean }) {
  const cell = compact ? 'whitespace-nowrap px-3 py-2.5' : 'whitespace-nowrap px-4 py-3.5 md:px-6 md:py-4'
  return (
    <div>
      <div className="overflow-x-auto rounded-[3px] border border-line">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <caption className="sr-only">Bảng số đo theo size của GOLA Designs</caption>
          <thead className="bg-blush">
            <tr>
              {['Size', 'Vòng ngực (cm)', 'Vòng eo (cm)', 'Vòng mông (cm)', 'Chiều cao (cm)', 'Cân nặng (kg)'].map((h) => (
                <th key={h} scope="col" className={`${cell} text-xs font-semibold uppercase tracking-[0.12em]`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sizeChart.map((r, i) => (
              <tr key={r.size} className={i % 2 ? 'bg-cream' : 'bg-white'}>
                <th scope="row" className={`${cell} font-serif text-lg font-medium`}>
                  {r.size}
                </th>
                <td className={cell}>{r.bust}</td>
                <td className={cell}>{r.waist}</td>
                <td className={cell}>{r.hip}</td>
                <td className={cell}>{r.height}</td>
                <td className={cell}>{r.weight}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sizeChartIsPlaceholder && (
        <p className="mt-3 text-xs text-muted">
          * Số đo tham khảo cho bản demo — đang chờ GOLA xác nhận bảng size chính thức.
        </p>
      )}
    </div>
  )
}
