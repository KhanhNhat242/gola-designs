import Image from 'next/image'
import Link from 'next/link'
import Icon from '@/components/ui/Icon'
import { getCollection } from '@/data/collections'
import { lookbookItems } from '@/data/lookbook'
import { getProduct } from '@/data/products'
import { noWidow } from '@/lib/format'
import type { LookbookItem } from '@/types'

/* Editorial Grid / Magazine (REQUIREMENTS 3.5.2): lưới bất đối xứng, ảnh lớn, chú thích nhỏ, "Mua look này". */
const PICKS = ['lg-12', 'xt-09', 'xt-06']

function Look({ item, index, sizes, aspect }: { item: LookbookItem; index: number; sizes: string; aspect: string }) {
  const product = item.productSlug ? getProduct(item.productSlug) : undefined
  const collection = getCollection(item.collection)
  return (
    <figure>
      <Link
        href={product ? `/san-pham/${product.slug}` : '/lookbook'}
        className={`group relative block overflow-hidden rounded-[4px] bg-blush ${aspect}`}
        aria-label={product ? `Mua look này: ${product.name}` : 'Xem lookbook'}
      >
        <Image src={item.src} alt={item.alt} fill sizes={sizes} className="object-cover" />
        <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10" />
      </Link>
      <figcaption className="mt-3 flex flex-wrap items-end justify-between gap-x-3 gap-y-1.5 border-t border-line pt-3 lg:mt-4">
        <span className="min-w-0">
          <span className="block text-[0.625rem] uppercase tracking-[0.22em] text-muted">
            Look {String(index + 1).padStart(2, '0')}
            {collection && ` · ${collection.name.split(' – ')[0]}`}
          </span>
          {product && <span className="mt-1 block font-serif text-base leading-snug md:text-lg">{noWidow(product.name)}</span>}
        </span>
        {product && (
          <Link
            href={`/san-pham/${product.slug}`}
            className="group/cta mt-0.5 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-rose"
            tabIndex={-1}
            aria-hidden
          >
            <span className="link-underline">Mua look này</span>
            <Icon name="arrowRight" size={14} className="transition-transform duration-300 group-hover/cta:translate-x-0.5" />
          </Link>
        )}
      </figcaption>
    </figure>
  )
}

export default function LookbookTeaser() {
  const items = PICKS.map((id) => lookbookItems.find((i) => i.id === id)).filter((i) => i !== undefined)
  const [main, ...rest] = items

  return (
    <section aria-labelledby="lookbook-title" className="border-t border-line bg-white py-16 lg:py-26">
      <div className="container-page grid gap-x-7 gap-y-10 md:grid-cols-12 md:gap-x-6 lg:gap-x-7">
        {/* Ảnh lớn */}
        <div className="order-2 md:order-1 md:col-span-6 md:row-span-2">
          {main && <Look item={main} index={0} aspect="aspect-4/5" sizes="(min-width: 768px) 46vw, 100vw" />}
        </div>

        {/* Chữ */}
        <div className="order-1 md:order-2 md:col-span-6 md:self-end lg:col-span-5 lg:col-start-8">
          <h2 id="lookbook-title" className="heading-display text-[2.375rem] md:text-5xl lg:text-[3.5rem]">
            {noWidow('Khoảnh khắc mùa lễ hội')}
          </h2>
          <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted lg:text-base">
            {noWidow('Lady Grace và Xuân Thì 27 qua ống kính. Mỗi look đều có thể mua ngay.')}
          </p>
          <Link href="/lookbook" className="btn btn-primary mt-7 hidden md:inline-flex lg:mt-9">
            Xem trọn Lookbook
          </Link>
        </div>

        {/* Hai ảnh nhỏ so le */}
        <div className="order-3 grid grid-cols-2 gap-3.5 md:col-span-6 md:gap-6 lg:gap-7">
          {rest.map((item, i) => (
            <div key={item.id} className={i === 1 ? 'mt-10 md:mt-14' : ''}>
              <Look item={item} index={i + 1} aspect="aspect-3/4" sizes="(min-width: 768px) 23vw, 48vw" />
            </div>
          ))}
        </div>

        <div className="order-4 md:hidden">
          <Link href="/lookbook" className="btn btn-primary w-full">
            Xem trọn Lookbook
          </Link>
        </div>
      </div>
    </section>
  )
}
