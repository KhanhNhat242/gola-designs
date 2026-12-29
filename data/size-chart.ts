import type { SizeRow } from '@/types'

// PLACEHOLDER: cần sale xác nhận — số đo mẫu, phiếu chưa có bảng size thật.
export const sizeChartIsPlaceholder = true

export const sizeChart: SizeRow[] = [
  { size: 'S', bust: '78 – 82', waist: '62 – 66', hip: '84 – 88', height: '150 – 158', weight: '40 – 46' },
  { size: 'M', bust: '82 – 86', waist: '66 – 70', hip: '88 – 92', height: '155 – 162', weight: '46 – 51' },
  { size: 'L', bust: '86 – 90', waist: '70 – 74', hip: '92 – 96', height: '158 – 165', weight: '51 – 56' },
  { size: 'XL', bust: '90 – 94', waist: '74 – 78', hip: '96 – 100', height: '160 – 168', weight: '56 – 61' },
]

export const measureGuide = [
  { title: 'Vòng ngực', text: 'Quấn thước dây qua điểm đầy nhất của ngực, giữ thước song song với mặt đất.' },
  { title: 'Vòng eo', text: 'Đo quanh phần nhỏ nhất của eo, thường cao hơn rốn khoảng 2–3 cm.' },
  { title: 'Vòng mông', text: 'Đứng thẳng, khép chân, đo quanh phần nở nhất của mông.' },
  { title: 'Chọn size', text: 'Nếu số đo nằm giữa hai size, nàng nên chọn size lớn hơn hoặc nhắn GOLA để được tư vấn.' },
]
