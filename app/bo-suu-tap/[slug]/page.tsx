import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import LookbookGallery from '@/components/lookbook/LookbookGallery'
import ProductCard from '@/components/product/ProductCard'
import { Breadcrumbs } from '@/components/ui/PageHeader'
import SectionHeading from '@/components/ui/SectionHeading'
import { collections, getCollection } from '@/data/collections'
import { lookbookItems } from '@/data/lookbook'
import { getLookProductNames, getProductsByCollection } from '@/lib/catalog'
import { noWidow } from '@/lib/format'

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: PageProps<'/bo-suu-tap/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const c = getCollection(slug)
  if (!c) return { title: 'Không tìm thấy bộ sưu tập' }
  return {
    title: c.name,
    description: c.description,
    openGraph: { images: [{ url: c.poster, alt: `BST ${c.name}` }] },
  }
}

async function CollectionContent({ params }: { params: PageProps<'/bo-suu-tap/[slug]'>['params'] }) {
  const { slug } = await params
  const collection = getCollection(slug)
  if (!collection) notFound()

  const items = getProductsByCollection(collection.slug)
  // Editorial: 7 look đầu = hàng [ngang + dọc] → [3 dọc] → [ngang + dọc]
  const looks = lookbookItems.filter((l) => l.collection === collection.slug && l.src !== collection.poster).slice(0, 7)
  const [title, season] = collection.name.split(' – ')

  return (
    <>
      {/* Banner BST: chữ bên trái, poster (đã có typography của thương hiệu) bên phải */}
      <section className="overflow-hidden border-b border-line bg-blush">
        <div className="container-page grid items-center gap-8 py-8 md:py-12 lg:min-h-[calc(100svh-var(--header-h)-6rem)] lg:grid-cols-12 lg:gap-14 lg:py-14">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <Breadcrumbs className="mb-6 lg:mb-10" items={[{ label: 'Bộ sưu tập', href: '/bo-suu-tap' }, { label: collection.name }]} />
            <p className="eyebrow hero-rise mb-4">{collection.subtitle}</p>
            <h1 className="hero-rise font-serif font-medium italic leading-[0.92]" style={{ ['--d' as string]: '120ms' }}>
              <span className="block text-[3.75rem] tracking-[-0.02em] md:text-[5.5rem] lg:text-[clamp(5rem,7.4vw,8.5rem)]">{title}</span>
              {season && <span className="mt-4 block text-sm font-normal not-italic uppercase tracking-[0.36em] md:text-base">{season}</span>}
            </h1>
            <p className="hero-rise mt-6 max-w-md text-[0.9375rem] leading-relaxed text-muted lg:text-base" style={{ ['--d' as string]: '240ms' }}>
              {noWidow(collection.description)}
            </p>
            <div className="hero-rise mt-8 flex gap-3" style={{ ['--d' as string]: '360ms' }}>
              <Link href={`/san-pham?bo-suu-tap=${collection.slug}`} className="btn btn-primary flex-1 sm:flex-none">
                Mua theo BST
              </Link>
              <Link href="/lookbook" className="btn btn-outline flex-1 bg-cream/60 sm:flex-none">
                Lookbook
              </Link>
            </div>
          </div>
          <div className="hero-unveil relative order-1 -mx-5 aspect-3/2 overflow-hidden md:mx-0 md:rounded-[4px] lg:order-2 lg:col-span-7">
            <Image
              src={collection.poster}
              alt={`Ảnh bìa bộ sưu tập ${collection.name}`}
              fill
              preload
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Lookbook BST — Editorial Grid */}
      {looks.length > 0 && (
        <section className="bg-cream py-15 lg:py-24" aria-labelledby="bst-lookbook">
          <div className="container-page">
            <SectionHeading id="bst-lookbook"
              title="Khoảnh khắc trong BST"
              description="Chạm vào ảnh để xem lớn, hoặc mua ngay đúng look nàng thích."
              action={{ label: 'Xem trọn Lookbook', href: `/lookbook#${collection.slug}` }}
            />
            <LookbookGallery items={looks} productNames={getLookProductNames(looks)} />
          </div>
        </section>
      )}

      {/* Sản phẩm thuộc BST — lưới thẻ đều (catalogue) */}
      <section className="border-t border-line bg-white py-15 lg:py-24" aria-labelledby="bst-san-pham">
        <div className="container-page">
          <SectionHeading id="bst-san-pham" eyebrow={`${items.length} thiết kế`} title="Trọn bộ sưu tập" action={{ label: 'Lọc trong cửa hàng', href: `/san-pham?bo-suu-tap=${collection.slug}` }} />
          <div className="grid grid-cols-2 gap-x-3.5 gap-y-9 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
            {items.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default function CollectionPage({ params }: PageProps<'/bo-suu-tap/[slug]'>) {
  // params là dữ liệu URL → đọc bên trong Suspense (Partial Prefetching)
  return (
    <Suspense fallback={<div className="min-h-[min(78svh,46rem)] animate-pulse bg-blush" aria-busy="true" aria-label="Đang tải bộ sưu tập" />}>
      <CollectionContent params={params} />
    </Suspense>
  )
}
