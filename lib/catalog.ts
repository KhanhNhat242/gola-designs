import { categories, isCategorySlug } from '@/data/categories'
import { collections } from '@/data/collections'
import { products } from '@/data/products'
import type { CategorySlug, LookbookItem, Product } from '@/types'

export const SORT_OPTIONS = [
  { value: 'moi-nhat', label: 'Mới nhất' },
  { value: 'gia-tang', label: 'Giá tăng dần' },
  { value: 'gia-giam', label: 'Giá giảm dần' },
] as const

export type SortValue = (typeof SORT_OPTIONS)[number]['value']

export interface CatalogQuery {
  category?: CategorySlug
  collection?: string
  sort: SortValue
}

type RawParams = Record<string, string | string[] | undefined>

function first(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v
}

/** Query string → bộ lọc hợp lệ (bỏ giá trị lạ). */
export function parseCatalogQuery(params: RawParams): CatalogQuery {
  const cat = first(params['danh-muc'])
  const col = first(params['bo-suu-tap'])
  const sort = first(params['sap-xep'])
  return {
    category: cat && isCategorySlug(cat) ? cat : undefined,
    collection: col && collections.some((c) => c.slug === col) ? col : undefined,
    sort: SORT_OPTIONS.some((o) => o.value === sort) ? (sort as SortValue) : 'moi-nhat',
  }
}

export function buildCatalogHref(query: Partial<CatalogQuery>): string {
  const sp = new URLSearchParams()
  if (query.category) sp.set('danh-muc', query.category)
  if (query.collection) sp.set('bo-suu-tap', query.collection)
  if (query.sort && query.sort !== 'moi-nhat') sp.set('sap-xep', query.sort)
  const qs = sp.toString()
  return qs ? `/san-pham?${qs}` : '/san-pham'
}

export function sortProducts(list: Product[], sort: SortValue): Product[] {
  const copy = [...list]
  if (sort === 'gia-tang') return copy.sort((a, b) => a.price - b.price)
  if (sort === 'gia-giam') return copy.sort((a, b) => b.price - a.price)
  return copy.sort((a, b) => b.addedOrder - a.addedOrder)
}

export function filterProducts(query: CatalogQuery): Product[] {
  const list = products.filter(
    (p) =>
      (!query.category || p.category === query.category) &&
      (!query.collection || p.collection === query.collection),
  )
  return sortProducts(list, query.sort)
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
