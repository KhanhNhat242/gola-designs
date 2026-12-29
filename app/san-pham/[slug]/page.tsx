import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import ProductCard from '@/components/product/ProductCard'
import ProductGallery from '@/components/product/ProductGallery'
import ProductPurchase from '@/components/product/ProductPurchase'
import Icon, { SocialIcon } from '@/components/ui/Icon'
import { Breadcrumbs } from '@/components/ui/PageHeader'
import SectionHeading from '@/components/ui/SectionHeading'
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

  const details = [
    { title: 'Mô tả', body: product.description },
    { title: 'Chất liệu', body: product.material },
    { title: 'Giao hàng & đổi trả', body: `${policies.shipping.value} ${policies.returns.value}` },
  ]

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
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            <div className="lg:col-span-7">
              <ProductGallery images={product.images} alt={product.imageAlt} />
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
                {collection && (
                  <Link href={`/bo-suu-tap/${collection.slug}`} className="eyebrow link-underline text-rose!">
                    {collection.name}
                  </Link>
                )}
                <h1 className="heading-display mt-3 text-[2.5rem] md:text-5xl lg:text-[3.25rem]">{product.name}</h1>
                <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <p className="text-xl font-semibold tracking-wide text-ink">{formatPrice(product.price)}</p>
                  {product.isPlaceholderPrice && <span className="text-xs text-muted">Giá demo — đang chờ GOLA xác nhận</span>}
                </div>
                <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted">{noWidow(product.description)}</p>

                <div className="mt-8 border-t border-line pt-8">
                  <ProductPurchase
                    slug={product.slug}
                    name={product.name}
                    priceLabel={formatPrice(product.price)}
                    sizes={product.sizes}
                    soldOutSizes={product.soldOutSizes}
                    colors={product.colors}
                  />
                </div>

                {/* F-04: hỏi về mẫu này */}
                <div className="mt-6 rounded-[4px] bg-blush p-5">
                  <p className="text-sm">
                    Cần tư vấn size, chất liệu mẫu <strong className="font-medium">{product.name}</strong>?
                  </p>
                  <div className="mt-3.5 grid grid-cols-2 gap-3">
                    <a
                      href={store.zalo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Hỏi mẫu ${product.name} qua Zalo (mở tab mới)`}
                      className="btn btn-outline bg-white"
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
                      className="btn btn-outline bg-white"
                    >
                      <SocialIcon name="messenger" size={18} />
                      Messenger
                    </a>
                  </div>
                </div>

                <div className="mt-8 divide-y divide-line border-y border-line">
                  {details.map((d, i) => (
                    <details key={d.title} className="group" open={i === 0}>
                      <summary className="flex cursor-pointer list-none items-center justify-between py-4.5 text-xs font-medium uppercase tracking-[0.16em] [&::-webkit-details-marker]:hidden">
                        {d.title}
                        <Icon name="plus" size={16} className="transition-transform duration-300 group-open:rotate-45" />
                      </summary>
                      <p className="pb-5 text-sm leading-relaxed text-muted">{noWidow(d.body)}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-15 lg:py-24" aria-labelledby="lien-quan">
        <div className="container-page">
          <SectionHeading id="lien-quan" title="Có thể nàng cũng thích" action={{ label: 'Xem tất cả', href: '/san-pham' }} />
          <div className="grid grid-cols-2 gap-x-3.5 gap-y-9 md:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function ProductSkeleton() {
  return (
    <div className="container-page grid gap-8 pb-15 pt-14 lg:grid-cols-12 lg:gap-12 lg:pb-24" aria-busy="true" aria-label="Đang tải sản phẩm">
      <div className="aspect-4/5 animate-pulse rounded-[4px] bg-blush lg:col-span-7" />
      <div className="space-y-4 lg:col-span-5">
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
