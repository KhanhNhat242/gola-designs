import Link from 'next/link'
import ProductCard from '@/components/product/ProductCard'
import Icon from '@/components/ui/Icon'
import { buildCatalogHref, categories, collections, filterProducts, type CatalogQuery } from '@/lib/catalog'
import SortSelect from './SortSelect'

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? 'true' : undefined}
      className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4.5 text-[0.8125rem] transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.96] ${
        active ? 'border-ink bg-ink text-white' : 'border-field bg-white text-ink hover:border-ink'
      }`}
    >
      {active && <Icon name="check" size={14} className="-ml-1" />}
      {children}
    </Link>
  )
}

/** F-01: bộ lọc (Link → URL) + lưới sản phẩm. */
export default function CatalogView({ query }: { query: CatalogQuery }) {
  const list = filterProducts(query)
  const activeCategory = categories.find((c) => c.slug === query.category)
  const activeCollection = collections.find((c) => c.slug === query.collection)
  const hasFilter = !!(query.category || query.collection)

  return (
    <>
      <div className="sticky top-(--header-h) z-30 border-b border-line bg-cream/95 backdrop-blur-md">
        <div className="container-page flex flex-col gap-3 py-3.5 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-4">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Lọc theo danh mục">
            <Chip href={buildCatalogHref({ ...query, category: undefined })} active={!query.category}>
              Tất cả
            </Chip>
            {categories.map((c) => (
              <Chip key={c.slug} href={buildCatalogHref({ ...query, category: c.slug })} active={query.category === c.slug}>
                {c.name}
              </Chip>
            ))}
          </div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-muted lg:hidden" aria-live="polite">
              {list.length} sản phẩm
            </p>
            <SortSelect query={query} />
          </div>
        </div>
      </div>

      <section className="bg-cream py-10 lg:py-14" aria-label="Danh sách sản phẩm">
        <div className="container-page">
          <div className="mb-8 flex flex-col gap-4 lg:mb-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="-mx-5 flex items-center gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Lọc theo bộ sưu tập">
              <span className="eyebrow mr-2 shrink-0">Bộ sưu tập</span>
              <Chip href={buildCatalogHref({ ...query, collection: undefined })} active={!query.collection}>
                Tất cả BST
              </Chip>
              {collections.map((c) => (
                <Chip key={c.slug} href={buildCatalogHref({ ...query, collection: c.slug })} active={query.collection === c.slug}>
                  {c.name}
                </Chip>
              ))}
            </div>
            <p className="hidden shrink-0 text-sm text-muted lg:block" aria-live="polite">
              {list.length} sản phẩm
              {activeCategory ? ` · ${activeCategory.name}` : ''}
              {activeCollection ? ` · ${activeCollection.name}` : ''}
            </p>
          </div>

          {list.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-3.5 gap-y-9 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
              {list.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} preload={i < 2} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-[3px] border border-dashed border-field bg-white px-6 py-16 text-center lg:py-24">
              <span className="inline-flex size-14 items-center justify-center rounded-full bg-blush">
                <Icon name="bag" size={24} />
              </span>
              <h2 className="mt-5 font-serif text-3xl">Chưa có mẫu phù hợp</h2>
              <p className="mt-2 max-w-sm text-sm text-muted">
                Không có sản phẩm nào khớp với bộ lọc đang chọn. Nàng thử bỏ bớt bộ lọc nhé.
              </p>
              {hasFilter && (
                <Link href="/san-pham" className="btn btn-primary mt-7">
                  Xoá bộ lọc
                </Link>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export function CatalogSkeleton() {
  return (
    <div className="container-page py-10 lg:py-14" aria-busy="true" aria-label="Đang tải sản phẩm">
      <div className="mb-10 flex gap-2">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className="h-10 w-24 animate-pulse rounded-full bg-cream" />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-3.5 gap-y-9 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i}>
            <div className="aspect-4/5 animate-pulse rounded-[4px] bg-blush" />
            <div className="mt-4 h-4 w-3/4 animate-pulse bg-cream" />
            <div className="mt-2 h-3 w-1/3 animate-pulse bg-cream" />
          </div>
        ))}
      </div>
    </div>
  )
}
