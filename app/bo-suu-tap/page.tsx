import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Icon from '@/components/ui/Icon'
import SplitBanner from '@/components/ui/SplitBanner'
import { lookbookItems } from '@/data/lookbook'
import { collections, getProductsByCollection } from '@/lib/catalog'
import { noWidow } from '@/lib/format'

/** Ảnh banner (id trong data/lookbook), cần ảnh độ phân giải cao (≥1600px) vì mỗi bên rộng ~50vw */
const BANNER_LOOKS = { left: 'lg-05', right: 'lg-03' } as const

function bannerImage(id: string) {
  const look = lookbookItems.find((l) => l.id === id)
  return { src: look?.src ?? '', alt: look?.alt ?? '' }
}

export const metadata: Metadata = {
  title: 'Bộ sưu tập',
  description: 'Các bộ sưu tập theo mùa của GOLA Designs: Lady Grace – The Festival Season và Xuân Thì 27 – Tết Đinh Mùi.',
}

export default function CollectionsPage() {
  return (
    <>
      <SplitBanner
        title="Bộ sưu tập"
        description="Mỗi mùa một câu chuyện — thiết kế riêng của GOLA, mềm mại và nữ tính cho từng khoảnh khắc."
        crumbs={[{ label: 'Bộ sưu tập' }]}
        images={{
          left: { ...bannerImage(BANNER_LOOKS.left), position: 'object-[center_25%]' },
          right: { ...bannerImage(BANNER_LOOKS.right), position: 'object-[80%_25%]' },
        }}
      />
      <section className="bg-cream py-15 lg:py-24">
        <div className="container-page space-y-16 lg:space-y-26">
          {collections.map((c, i) => {
            const items = getProductsByCollection(c.slug)
            const reversed = i % 2 === 1
            return (
              <article key={c.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
                <Link
                  href={`/bo-suu-tap/${c.slug}`}
                  className={`group relative block aspect-3/2 overflow-hidden rounded-[3px] bg-blush lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}
                >
                  <Image
                    src={c.poster}
                    alt={`Ảnh bìa bộ sưu tập ${c.name}`}
                    fill
                    preload={i === 0}
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-(--ease-soft) group-hover:scale-[1.03]"
                  />
                </Link>
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="mb-3 text-sm text-muted lg:mb-4">
                    {c.subtitle} · {items.length} thiết kế
                  </p>
                  <h2 className="heading-display text-[2.5rem] md:text-5xl lg:text-[3.5rem]">{noWidow(c.name)}</h2>
                  <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted lg:text-base">{noWidow(c.description)}</p>
                  <Link href={`/bo-suu-tap/${c.slug}`} className="btn btn-primary mt-8">
                    Khám phá BST <Icon name="arrowRight" size={16} />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}
