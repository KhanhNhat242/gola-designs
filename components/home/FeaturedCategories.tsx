import Image from 'next/image'
import Link from 'next/link'
import SectionHeading from '@/components/ui/SectionHeading'
import { getCategory, homeBento } from '@/data/categories'
import { countByCategory } from '@/lib/catalog'
import { noWidow } from '@/lib/format'
import type { BentoSize } from '@/types'

/* Bento Grid (REQUIREMENTS 3.5.2): ô lớn 2×2, ô ngang 2×1, hai ô vuông 1×1.
   Mobile: ô lớn & ô ngang trải hết 2 cột, hai ô thường nằm cạnh nhau. */
const tileClass: Record<BentoSize, string> = {
  feature: 'col-span-2 aspect-square sm:aspect-[4/3] md:row-span-2 md:aspect-auto',
  wide: 'col-span-2 aspect-[16/10] md:aspect-auto',
  standard: 'aspect-3/4 md:aspect-auto',
}

const imageSizes: Record<BentoSize, string> = {
  feature: '(min-width: 768px) 48vw, 100vw',
  wide: '(min-width: 768px) 48vw, 100vw',
  standard: '(min-width: 768px) 24vw, 48vw',
}

export default function FeaturedCategories() {
  const tiles = homeBento.flatMap((t) => {
    const category = getCategory(t.slug)
    return category ? [{ ...t, category }] : []
  })

  return (
    <section id="danh-muc" aria-labelledby="danh-muc-title" className="bg-cream py-15 lg:py-24">
      <div className="container-page">
        <SectionHeading id="danh-muc-title"
          title="Danh mục nổi bật"
          action={{ label: 'Tất cả sản phẩm', href: '/san-pham' }}
        />
        <ul className="grid grid-cols-2 gap-3.5 md:auto-rows-[30vw] md:grid-cols-4 md:gap-6 lg:auto-rows-[24vw] lg:gap-7">
          {tiles.map(({ category: c, size, badge, focus }) => {
            const big = size === 'feature'
            return (
              <li
                key={c.slug}
                className={tileClass[size]}
              >
                <Link
                  href={`/san-pham?danh-muc=${c.slug}`}
                  className="group relative block size-full overflow-hidden rounded-[4px] bg-blush"
                >
                  <Image
                    src={c.image}
                    alt={`Danh mục ${c.name} — ${c.description}`}
                    fill
                    sizes={imageSizes[size]}
                    style={{ objectPosition: focus }}
                    className="object-cover transition-transform duration-[1.4s] ease-(--ease-soft) group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-ink/60 via-ink/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white md:p-5 lg:p-7">
                    <div>
                      <p className="whitespace-nowrap text-xs text-white/85 md:text-[0.8125rem]">
                        {badge && `${badge} · `}
                        {countByCategory(c.slug)} mẫu
                      </p>
                      <h3
                        className={`mt-1 font-serif leading-[1.05] ${
                          big ? 'text-[2rem] md:text-[2.5rem] lg:text-[3.25rem]' : 'text-[1.375rem] md:text-[1.625rem] lg:text-[2rem]'
                        }`}
                      >
                        {noWidow(c.name)}
                      </h3>
                    </div>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
