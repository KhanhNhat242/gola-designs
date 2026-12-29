import Image from 'next/image'
import Link from 'next/link'
import { getCollection } from '@/data/collections'
import { getProduct } from '@/data/products'
import { formatPrice, noWidow } from '@/lib/format'
import type { Product } from '@/types'

const FEATURED = ['ao-dai-xuan-cat', 'ao-dai-xuan-y', 'kieu-vien']

export default function TetSection() {
  const collection = getCollection('xuan-thi-27-tet-dinh-mui')
  const featured = FEATURED.map((s) => getProduct(s)).filter((p): p is Product => !!p)

  return (
    <section aria-labelledby="tet-title" className="overflow-hidden border-t border-line bg-blush py-16 lg:py-26">
      <div className="container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-16 xl:gap-20">
        {/* Ảnh */}
        <div className="lg:col-span-6">
          <div className="relative aspect-4/5 overflow-hidden rounded-[3px] bg-white">
            <Image
              src="/images/products/ba-ba-duyen-y/06.jpg"
              alt="Người mẫu mặc set bà ba Duyên Ý tím pastel ngồi bên hoa lan trắng"
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Nội dung */}
        <div className="lg:col-span-6">
          <div>
            <p className="eyebrow mb-3 lg:mb-4">{collection?.name ?? 'Áo dài & Set Tết'}</p>
            <h2 id="tet-title" className="heading-display text-[2.375rem] md:text-5xl lg:text-[3.5rem]">
              {noWidow('Áo dài & Set Tết đón xuân')}
            </h2>
            <p className="mt-5 max-w-lg text-[0.9375rem] leading-relaxed text-muted lg:text-base">
              {noWidow('Áo dài Xuân Cát, Xuân Ý lụa tơ và set Kiều Viên gấm lụa hoạ tiết truyền thống cho mùa Tết.')}
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-3 gap-3.5 md:gap-5 lg:mt-10">
            {featured.map((p) => (
              <li key={p.slug}>
                <Link href={`/san-pham/${p.slug}`} className="group block">
                  <div className="relative aspect-4/5 overflow-hidden rounded-[4px] bg-white">
                    <Image
                      src={p.images[0]}
                      alt={p.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 14vw, 30vw"
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-3 font-serif text-base leading-snug md:text-lg">{noWidow(p.name)}</h3>
                  <p className="mt-0.5 text-sm font-medium text-ink">{formatPrice(p.price)}</p>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex gap-3 lg:mt-11">
            <Link href={collection ? `/bo-suu-tap/${collection.slug}` : '/bo-suu-tap'} className="btn btn-primary flex-1 sm:flex-none">
              Xem BST Tết
            </Link>
            <Link href="/san-pham?danh-muc=ao-dai-cach-tan" className="btn btn-outline flex-1 sm:flex-none">
              Áo dài cách tân
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
