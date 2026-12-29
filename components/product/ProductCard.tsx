import Image from 'next/image'
import Link from 'next/link'
import { isNewArrival } from '@/lib/catalog'
import { formatPrice, noWidow } from '@/lib/format'
import type { Product } from '@/types'
import QuickAddButton from './QuickAddButton'

interface ProductCardProps {
  product: Product
  sizes?: string
  index?: number
  preload?: boolean
  /** Ẩn nhãn "Mới" khi cả khu vực đã là hàng mới */
  showNewBadge?: boolean
}

export default function ProductCard({
  product,
  sizes = '(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw',
  preload,
  showNewBadge = true,
}: ProductCardProps) {
  const href = `/san-pham/${product.slug}`
  const alt = product.images[1]
  const fresh = showNewBadge && isNewArrival(product)
  const quick = { slug: product.slug, name: product.name, sizes: product.sizes, colors: product.colors }

  return (
    <article
      className="group relative flex flex-col"
    >
      <div className="card-media relative aspect-4/5 overflow-hidden rounded-[4px] bg-blush">
        <Link href={href} aria-label={product.name} className="absolute inset-0 z-1">
          <Image
            src={product.images[0]}
            alt={product.imageAlt}
            fill
            sizes={sizes}
            preload={preload}
            className="card-main object-cover"
          />
          {alt && (
            <Image src={alt} alt="" aria-hidden fill sizes={sizes} className="card-alt object-cover" />
          )}
        </Link>
        {fresh && (
          <span className="pointer-events-none absolute left-3 top-3 z-2 bg-white px-2 py-0.5 text-xs font-medium text-rose">Mới</span>
        )}
        {/* Thêm nhanh: chỉ desktop khi hover/focus — mobile chạm vào thẻ để chọn size */}
        <div className="absolute inset-x-3 bottom-3 z-2 hidden translate-y-3 opacity-0 transition-all duration-500 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 lg:block">
          <QuickAddButton product={quick} />
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-3.5 lg:pt-4">
        <h3 className="font-serif text-lg leading-snug md:text-xl">
          <Link href={href} className="link-underline">
            {noWidow(product.name)}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-ink">{formatPrice(product.price)}</p>
      </div>
    </article>
  )
}
