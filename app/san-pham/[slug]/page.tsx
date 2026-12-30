import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import ProductGallery from '@/components/product/ProductGallery'
import ProductPurchase from '@/components/product/ProductPurchase'
import QuickAddButton from '@/components/product/QuickAddButton'
import Icon, { SocialIcon } from '@/components/ui/Icon'
import { Breadcrumbs } from '@/components/ui/PageHeader'
import { getCategory } from '@/data/categories'
import { getCollection } from '@/data/collections'
import { getProduct, products } from '@/data/products'
import { policies, store } from '@/data/store'
import { getRelatedProducts } from '@/lib/catalog'
import { formatPrice, noWidow } from '@/lib/format'

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<'/san-pham/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return { title: 'Không tìm thấy sản phẩm' }
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [{ url: product.images[0], alt: product.imageAlt }] },
  }
}

async function ProductContent({ params }: { params: PageProps<'/san-pham/[slug]'>['params'] }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const category = getCategory(product.category)
  const collection = getCollection(product.collection)
  const related = getRelatedProducts(product, 4)

  // Bảng thông số: chỉ dữ liệu có thật trong data/products.ts
  const specs = [
    { label: 'Danh mục', value: category?.name },
    { label: 'Bộ sưu tập', value: collection?.name },
    { label: 'Chất liệu', value: product.material },
    { label: 'Size', value: product.sizes.join(' · ') },
    { label: 'Màu sắc', value: product.colors.map((c) => c.name).join(', ') },
  ].filter((r): r is { label: string; value: string } => !!r.value)

  return (
    <>
      <section className="bg-cream pb-15 pt-6 lg:pb-24 lg:pt-8">
        <div className="container-page">
          <Breadcrumbs
            className="mb-5 lg:mb-8"
            items={[
              { label: 'Sản phẩm', href: '/san-pham' },
              ...(category ? [{ label: category.name, href: `/san-pham?danh-muc=${category.slug}` }] : []),
              { label: product.name },
            ]}
          />

          <div className="grid gap-x-12 gap-y-10 lg:grid-cols-2 xl:gap-x-20">
            {/* ——— Ảnh ——— */}
            <ProductGallery images={product.images} alt={product.imageAlt} />

            {/* ——— Thông tin + mua ——— */}
            <div className="lg:pt-2">
              <h1 className="font-serif text-[2.25rem] leading-[1.1] text-ink md:text-[2.75rem] lg:text-[3rem]">
                {noWidow(product.name)}
              </h1>
              <p className="mt-2 text-sm text-muted">
                {collection ? (
                  <Link href={`/bo-suu-tap/${collection.slug}`} className="link-underline text-rose">
                    {collection.name}
                  </Link>
                ) : null}
                {collection && category ? ' · ' : null}
                {category?.name}
              </p>

              <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="text-[2rem] font-semibold leading-none tracking-tight text-ink lg:text-[2.25rem]">
                  {formatPrice(product.price)}
                </p>
              </div>

              <div className="mt-8">
                <ProductPurchase
                  slug={product.slug}
                  name={product.name}
                  priceLabel={formatPrice(product.price)}
                  sizes={product.sizes}
                  soldOutSizes={product.soldOutSizes}
                  colors={product.colors}
                  description={
                    <div>
                      <h2 className="border-b border-line pb-2.5 text-xs font-medium uppercase tracking-[0.16em]">Mô tả</h2>
                      <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">{noWidow(product.description)}</p>
                    </div>
                  }
                />
              </div>
            </div>

            {/* ——— Bảng thông số (dưới ảnh) ——— */}
            <section aria-labelledby="thong-so">
              <h2 id="thong-so" className="sr-only">
                Thông số sản phẩm
              </h2>
              <dl className="divide-y divide-line border-y border-line">
                {specs.map((r) => (
                  <div key={r.label} className="flex items-baseline justify-between gap-6 py-3.5 text-sm">
                    <dt className="shrink-0 font-semibold text-ink">{r.label}</dt>
                    <dd className="text-right text-muted">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* ——— F-04: hỏi về mẫu này + giao hàng & đổi trả ——— */}
            <div className="space-y-5">
              <div className="rounded-2xl bg-blush p-5 lg:p-6">
                <p className="text-sm">
                  Cần tư vấn size, chất liệu mẫu <strong className="font-medium">{product.name}</strong>?
                </p>
                <div className="mt-3.5 grid grid-cols-2 gap-3">
                  <a
                    href={store.zalo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Hỏi mẫu ${product.name} qua Zalo (mở tab mới)`}
                    className="btn btn-outline rounded-xl bg-white"
                  >
                    <span className="text-zalo [--zalo-text:var(--color-white)]">
                      <SocialIcon name="zalo" size={20} />
                    </span>
                    Zalo
                  </a>
                  <a
                    href={store.messenger}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Hỏi mẫu ${product.name} qua Messenger (mở tab mới)`}
                    className="btn btn-outline rounded-xl bg-white"
                  >
                    <SocialIcon name="messenger" size={18} />
                    Messenger
                  </a>
                </div>
              </div>
              <details className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-xs font-medium uppercase tracking-[0.16em] [&::-webkit-details-marker]:hidden">
                  Giao hàng & đổi trả
                  <Icon name="plus" size={16} className="transition-transform duration-300 group-open:rotate-45" />
                </summary>
                {/* PLACEHOLDER: chính sách chờ sale xác nhận (data/store.ts) */}
                <p className="pb-5 text-sm leading-relaxed text-muted">{noWidow(`${policies.shipping.value} ${policies.returns.value}`)}</p>
              </details>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream pb-15 lg:pb-24" aria-labelledby="lien-quan">
        <div className="container-page border-t border-line pt-12 lg:pt-16">
          <div className="mb-8 flex items-center justify-between gap-4 lg:mb-10">
            <h2 id="lien-quan" className="font-serif text-[1.75rem] leading-tight md:text-4xl">
              Có thể nàng cũng thích
            </h2>
            <Link
              href="/san-pham"
              className="group inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-ink/20 bg-white px-4 text-sm font-medium transition-colors hover:border-ink"
            >
              Xem tất cả
              <Icon name="arrowRight" size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-3.5 gap-y-9 md:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
            {related.map((p) => (
              <li key={p.slug} data-reveal="up">
                <div className="relative">
                  <Link href={`/san-pham/${p.slug}`} className="group block overflow-hidden rounded-2xl bg-blush">
                    <span className="relative block aspect-4/5">
                      <Image
                        src={p.images[0]}
                        alt={p.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 23vw, 46vw"
                        className="object-cover transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.03]"
                      />
                    </span>
                  </Link>
                  <div className="absolute -bottom-4 right-3 md:right-4">
                    <QuickAddButton product={p} variant="solid" />
                  </div>
                </div>
                <Link href={`/san-pham/${p.slug}`} className="mt-3 block pr-14 text-sm leading-snug text-ink-soft hover:text-ink">
                  {p.name}
                </Link>
                <p className="mt-1 text-[0.9375rem] font-semibold text-ink">{formatPrice(p.price)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

function ProductSkeleton() {
  return (
    <div className="container-page grid gap-10 pb-15 pt-14 lg:grid-cols-2 lg:gap-12 lg:pb-24 xl:gap-20" aria-busy="true" aria-label="Đang tải sản phẩm">
      <div className="aspect-4/5 animate-pulse rounded-3xl bg-blush" />
      <div className="space-y-4">
        <div className="h-3 w-40 animate-pulse bg-blush" />
        <div className="h-12 w-3/4 animate-pulse bg-blush" />
        <div className="h-5 w-32 animate-pulse bg-blush" />
        <div className="h-24 w-full animate-pulse bg-blush" />
      </div>
    </div>
  )
}

export default function ProductPage({ params }: PageProps<'/san-pham/[slug]'>) {
  // params là dữ liệu URL → đọc bên trong Suspense (Partial Prefetching)
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  )
}
