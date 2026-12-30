import { categories, isCategorySlug } from '@/data/categories'
import { collections } from '@/data/collections'
import { products } from '@/data/products'
import type { CategorySlug, LookbookItem, Product, ProductColor, Size } from '@/types'

export const SORT_OPTIONS = [
  { value: 'moi-nhat', label: 'Mới nhất' },
  { value: 'gia-tang', label: 'Giá tăng dần' },
  { value: 'gia-giam', label: 'Giá giảm dần' },
] as const

export type SortValue = (typeof SORT_OPTIONS)[number]['value']

export const SIZES: Size[] = ['S', 'M', 'L', 'XL']

/** F-01: số mẫu mỗi trang */
export const PAGE_SIZE = 12

export interface CatalogQuery {
  category?: CategorySlug
  collection?: string
  sizes: Size[]
  /** Khoá màu (slug của tên màu, ví dụ "do-ruou-vang") */
  colors: string[]
  sort: SortValue
  page: number
}

type RawParams = Record<string, string | string[] | undefined>

function first(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v
}

function list(v: string | string[] | undefined): string[] {
  return (first(v) ?? '').split(',').filter(Boolean)
}

/** "Đỏ rượu vang" → "do-ruou-vang" */
export function colorKey(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Các màu có trong dữ liệu (không trùng), theo thứ tự xuất hiện */
export const COLOR_OPTIONS: (ProductColor & { key: string })[] = (() => {
  const seen = new Map<string, ProductColor & { key: string }>()
  for (const p of products) for (const c of p.colors) {
    const key = colorKey(c.name)
    if (!seen.has(key)) seen.set(key, { ...c, key })
  }
  return [...seen.values()]
})()

/** Query string → bộ lọc hợp lệ (bỏ giá trị lạ). */
export function parseCatalogQuery(params: RawParams): CatalogQuery {
  const cat = first(params['danh-muc'])
  const col = first(params['bo-suu-tap'])
  const sort = first(params['sap-xep'])
  const page = Number(first(params['trang']))
  return {
    category: cat && isCategorySlug(cat) ? cat : undefined,
    collection: col && collections.some((c) => c.slug === col) ? col : undefined,
    sizes: SIZES.filter((s) => list(params['size']).includes(s)),
    colors: COLOR_OPTIONS.map((c) => c.key).filter((k) => list(params['mau']).includes(k)),
    sort: SORT_OPTIONS.some((o) => o.value === sort) ? (sort as SortValue) : 'moi-nhat',
    page: Number.isInteger(page) && page > 1 ? page : 1,
  }
}

/** Đổi bộ lọc thì về trang 1 — chỉ giữ `page` khi được truyền rõ. */
export function buildCatalogHref(query: Partial<CatalogQuery>): string {
  const sp = new URLSearchParams()
  if (query.category) sp.set('danh-muc', query.category)
  if (query.collection) sp.set('bo-suu-tap', query.collection)
  if (query.sizes?.length) sp.set('size', query.sizes.join(','))
  if (query.colors?.length) sp.set('mau', query.colors.join(','))
  if (query.sort && query.sort !== 'moi-nhat') sp.set('sap-xep', query.sort)
  if (query.page && query.page > 1) sp.set('trang', String(query.page))
  const qs = sp.toString().replaceAll('%2C', ',')
  return qs ? `/san-pham?${qs}` : '/san-pham'
}

/** Bật/tắt một giá trị trong bộ lọc chọn nhiều */
export function toggle<T>(values: T[], value: T): T[] {
  return values.includes(value) ? values.filter((v) => v !== value) : [...values, value]
}

export function sortProducts(list: Product[], sort: SortValue): Product[] {
  const copy = [...list]
  if (sort === 'gia-tang') return copy.sort((a, b) => a.price - b.price)
  if (sort === 'gia-giam') return copy.sort((a, b) => b.price - a.price)
  return copy.sort((a, b) => b.addedOrder - a.addedOrder)
}

type Facet = 'category' | 'collection' | 'sizes' | 'colors'

/** Lọc theo mọi bộ lọc, trừ `skip` (dùng để đếm số mẫu cho từng lựa chọn của một nhóm) */
function matches(p: Product, query: CatalogQuery, skip?: Facet): boolean {
  return (
    (skip === 'category' || !query.category || p.category === query.category) &&
    (skip === 'collection' || !query.collection || p.collection === query.collection) &&
    (skip === 'sizes' || !query.sizes.length || p.sizes.some((s) => query.sizes.includes(s))) &&
    (skip === 'colors' || !query.colors.length || p.colors.some((c) => query.colors.includes(colorKey(c.name))))
  )
}

export function filterProducts(query: CatalogQuery): Product[] {
  return sortProducts(
    products.filter((p) => matches(p, query)),
    query.sort,
  )
}

export function hasActiveFilter(query: CatalogQuery): boolean {
  return !!(query.category || query.collection || query.sizes.length || query.colors.length)
}

/** Số mẫu cho từng lựa chọn, tính theo các bộ lọc còn lại */
export function getCatalogFacets(query: CatalogQuery) {
  const pool = (skip: Facet) => products.filter((p) => matches(p, query, skip))
  const byCategory = pool('category')
  const bySize = pool('sizes')
  const byColor = pool('colors')
  return {
    categoryTotal: byCategory.length,
    categories: Object.fromEntries(categories.map((c) => [c.slug, byCategory.filter((p) => p.category === c.slug).length])),
    sizes: Object.fromEntries(SIZES.map((s) => [s, bySize.filter((p) => p.sizes.includes(s)).length])),
    colors: Object.fromEntries(
      COLOR_OPTIONS.map((c) => [c.key, byColor.filter((p) => p.colors.some((pc) => colorKey(pc.name) === c.key)).length]),
    ),
  }
}

export type CatalogFacets = ReturnType<typeof getCatalogFacets>

export function paginate<T>(items: T[], page: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)
  return { items: items.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE), page: current, totalPages }
}

export function getNewArrivals(limit: number): Product[] {
  return sortProducts(products, 'moi-nhat').slice(0, limit)
}

/** Số mẫu mới nhất (theo addedOrder) được gắn nhãn "Mới". */
export const NEW_BADGE_COUNT = 8

export function isNewArrival(product: Product): boolean {
  return getNewArrivals(NEW_BADGE_COUNT).some((p) => p.slug === product.slug)
}

export function getProductsByCollection(slug: string): Product[] {
  return sortProducts(
    products.filter((p) => p.collection === slug),
    'moi-nhat',
  )
}

export function getRelatedProducts(product: Product, limit: number): Product[] {
  const same = products.filter((p) => p.slug !== product.slug && p.category === product.category)
  const rest = products.filter((p) => p.slug !== product.slug && p.category !== product.category)
  return [...same, ...rest].slice(0, limit)
}

export function countByCategory(slug: CategorySlug): number {
  return products.filter((p) => p.category === slug).length
}

export { categories, collections }

/** Tên mẫu cho các look có productSlug (truyền xuống component client). */
export function getLookProductNames(items: LookbookItem[]): Record<string, string> {
  const names: Record<string, string> = {}
  for (const item of items) {
    if (!item.productSlug) continue
    const product = products.find((p) => p.slug === item.productSlug)
    if (product) names[item.productSlug] = product.name
  }
  return names
}
