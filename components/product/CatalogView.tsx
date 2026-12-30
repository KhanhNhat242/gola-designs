import Link from 'next/link'
import ProductCard from '@/components/product/ProductCard'
import Icon from '@/components/ui/Icon'
import { filterProducts, getCatalogFacets, hasActiveFilter, paginate, type CatalogQuery } from '@/lib/catalog'
import CatalogFilters from './CatalogFilters'
import FilterDrawer from './FilterDrawer'
import Pagination from './Pagination'
import SortSelect from './SortSelect'

const CARD_SIZES = '(min-width: 1280px) 18vw, (min-width: 1024px) 23vw, (min-width: 768px) 30vw, 46vw'

/** Số bộ lọc đang bật (hiện trên nút mở drawer) */
function activeCount(q: CatalogQuery) {
  return [q.category, q.collection].filter(Boolean).length + q.sizes.length + q.colors.length
}

/** F-01: cột bộ lọc (desktop) / drawer (mobile) + thanh công cụ + lưới sản phẩm + phân trang. */
export default function CatalogView({ query }: { query: CatalogQuery }) {
  const all = filterProducts(query)
  const { items, page, totalPages } = paginate(all, query.page)
  const facets = getCatalogFacets(query)
  const filters = <CatalogFilters query={query} facets={facets} />

  return (
    <section className="bg-cream py-8 lg:py-12" aria-label="Danh sách sản phẩm">
      <div className="container-page lg:grid lg:grid-cols-[16.5rem_1fr] lg:items-start lg:gap-10 xl:grid-cols-[17.5rem_1fr] xl:gap-12">
        {/* Cột bộ lọc (desktop) */}
        <aside
          aria-label="Bộ lọc sản phẩm"
          className="hidden max-h-[calc(100svh-var(--header-h)-3rem)] overflow-y-auto border border-line bg-white px-5 py-5 [scrollbar-width:thin] lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:block"
        >
          {filters}
        </aside>

        <div className="min-w-0">
          {/* Thanh công cụ */}
          <div className="mb-6 flex items-center justify-between gap-3 lg:mb-8">
            <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
              <FilterDrawer activeCount={activeCount(query)}>{filters}</FilterDrawer>
              <p className="whitespace-nowrap text-sm text-muted" aria-live="polite">
                <span className="font-medium text-ink">{all.length}</span> sản phẩm
              </p>
            </div>
            <SortSelect query={query} />
          </div>

          {items.length > 0 ? (
            <>
              <div className="grid grid-cols-2 gap-x-3.5 gap-y-9 md:grid-cols-3 md:gap-x-5 lg:gap-y-11 xl:grid-cols-4">
                {items.map((p, i) => (
                  <ProductCard key={p.slug} product={p} index={i} preload={i < 2} sizes={CARD_SIZES} />
                ))}
              </div>
              <Pagination query={query} page={page} totalPages={totalPages} />
            </>
          ) : (
            <div className="flex flex-col items-center rounded-[3px] border border-dashed border-field bg-white px-6 py-16 text-center lg:py-24">
              <span className="inline-flex size-14 items-center justify-center rounded-full bg-blush">
                <Icon name="bag" size={24} />
              </span>
              <h2 className="mt-5 font-serif text-3xl">Chưa có mẫu phù hợp</h2>
              <p className="mt-2 max-w-sm text-sm text-muted">
                Không có sản phẩm nào khớp với bộ lọc đang chọn. Nàng thử bỏ bớt bộ lọc nhé.
              </p>
              {hasActiveFilter(query) && (
                <Link href="/san-pham" className="btn btn-primary mt-7">
                  Xoá bộ lọc
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export function CatalogSkeleton() {
  return (
    <div
      className="container-page py-8 lg:grid lg:grid-cols-[16.5rem_1fr] lg:gap-10 lg:py-12 xl:grid-cols-[17.5rem_1fr] xl:gap-12"
      aria-busy="true"
      aria-label="Đang tải sản phẩm"
    >
      <div className="hidden h-[32rem] animate-pulse border border-line bg-white lg:block" />
      <div>
        <div className="mb-8 flex justify-between">
          <span className="h-10 w-28 animate-pulse bg-white" />
          <span className="h-10 w-40 animate-pulse bg-white" />
        </div>
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-9 md:grid-cols-3 md:gap-x-5 xl:grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i}>
              <div className="aspect-4/5 animate-pulse rounded-[4px] bg-blush" />
              <div className="mt-4 h-4 w-3/4 animate-pulse bg-white" />
              <div className="mt-2 h-3 w-1/3 animate-pulse bg-white" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
