const priceFormatter = new Intl.NumberFormat('vi-VN')

/** 1290000 → "1.290.000₫" */
export function formatPrice(value: number): string {
  return `${priceFormatter.format(value)}₫`
}

/**
 * Gắn `keep` từ cuối (mặc định 2) bằng khoảng trắng không ngắt (U+00A0) để dòng cuối
 * không bao giờ chỉ còn một chữ (bổ sung cho `text-wrap: pretty`).
 */
export function noWidow(text: string, keep = 2): string {
  const words = text.trim().split(/\s+/)
  if (words.length < 2) return words.join(' ')
  const head = words.slice(0, Math.max(0, words.length - keep))
  const tail = words.slice(-keep).join('\u00a0')
  return head.length ? `${head.join(' ')} ${tail}` : tail
}
