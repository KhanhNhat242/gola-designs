import Image, { getImageProps } from 'next/image'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { getCollection } from '@/data/collections'
import { getProduct } from '@/data/products'
import { store } from '@/data/store'
import type { Collection, Product } from '@/types'

/*
 * Hero dạng banner lookbook (REQUIREMENTS 3.5.2 — Exaggerated Minimalism):
 * ảnh banner BST làm nền · polaroid nghiêng trái · khối chữ lớn · polaroid nghiêng phải + chú thích "Mới".
 * Desktop: cao đúng 100svh; lớp phủ đo bằng --hu (= 1vw, co lại trên màn rộng hơn 21:10) nên luôn vừa khung.
 * Mobile/tablet: banner ở trên (chữ phủ đáy), hai polaroid xếp hàng bên dưới.
 */
const COLLECTION_SLUG = 'lady-grace-the-festival-season'
const POLAROID_SLUGS = { left: 'dam-ren-trang-tay-loe', right: 'dam-lua-den-dang-dai' } as const

const delay = (ms: number) => ({ ['--d' as string]: `${ms}ms` }) as CSSProperties

type PolaroidProps = {
  /** Nhịp nổi bồng bềnh (s) — mỗi ảnh một nhịp để chuyển động không đồng bộ */
  floatSeconds?: number
  product: Product
  caption: ReactNode
  sizes: string
  className?: string
  imageClassName?: string
  delayMs?: number
  children?: ReactNode
}

function Polaroid({ product, caption, sizes, className = '', imageClassName = '', delayMs = 0, floatSeconds = 6.5, children }: PolaroidProps) {
  // Bắt đầu nổi sau khi ảnh đã hiện xong (hero-unveil 1.4s)
  const floatStyle = { '--float-dur': `${floatSeconds}s`, '--float-delay': `${delayMs + 1400}ms` } as CSSProperties
  return (
    <div className={`relative ${className}`}>
      <div className="hero-float" style={floatStyle}>
        <Link
          href={`/san-pham/${product.slug}`}
          style={delay(delayMs)}
          className="hero-unveil group relative block bg-white p-[5%] pb-0 shadow-xl shadow-ink/15 transition-transform duration-500 ease-(--ease-soft) hover:-translate-y-1"
        >
          <figure>
            <div className="relative aspect-3/4 overflow-hidden bg-blush lg:aspect-[0.66]">
              <Image
                src={product.images[0]}
                alt={product.imageAlt}
                fill
                sizes={sizes}
                className={`object-cover transition-transform duration-700 ease-(--ease-soft) group-hover:scale-[1.03] ${imageClassName}`}
              />
            </div>
            <figcaption className="flex min-h-14 items-center justify-between gap-3 py-3 lg:min-h-[calc(4.4*var(--hu))] lg:gap-[calc(1*var(--hu))] lg:py-[calc(0.9*var(--hu))]">
              {caption}
            </figcaption>
          </figure>
        </Link>
        {children}
      </div>
    </div>
  )
}

/** Art direction: banner ngang từ 1024px, ảnh dọc cùng mẫu cho mobile/tablet (tránh phóng to bị mờ) */
function HeroBackground({ banner }: { banner: NonNullable<Collection['banner']> }) {
  const common = { alt: banner.alt, sizes: '100vw', fetchPriority: 'high' as const, loading: 'eager' as const }
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, ...banner.desktop })
  const {
    props: { srcSet: mobileSrcSet, ...rest },
  } = getImageProps({ ...common, ...banner.mobile })

  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={desktopSrcSet} />
      <source srcSet={mobileSrcSet} />
      <img
        {...rest}
        alt={banner.alt}
        className="absolute inset-0 -z-10 size-full object-cover object-[center_18%] lg:object-[25%_20%]"
      />
    </picture>
  )
}

export default function HomeHero() {
  const collection = getCollection(COLLECTION_SLUG)
  const collectionHref = collection ? `/bo-suu-tap/${collection.slug}` : '/bo-suu-tap'
  const banner = collection?.banner
  const left = getProduct(POLAROID_SLUGS.left)
  const right = getProduct(POLAROID_SLUGS.right)

  return (
    <section
      aria-labelledby="hero-title"
      data-header-overlay
      className="relative isolate -mt-(--header-h) overflow-hidden bg-blush lg:h-svh lg:min-h-[38rem] lg:w-full [--hu:min(1vw,2.1svh)]"
    >
      {/* ——— Banner nền + lớp chữ ——— */}
      <div className="relative h-[86svh] min-h-[36rem] lg:absolute lg:inset-0 lg:h-auto lg:min-h-0">
        {banner && <HeroBackground banner={banner} />}
        {/* Mobile: phủ blush ở đáy để chữ đạt tương phản */}
        <div className="absolute inset-x-0 bottom-0 -z-10 h-[58%] bg-linear-to-t from-blush from-35% via-blush/80 to-transparent lg:hidden" />

        {/* Đường cong mảnh chạy qua banner (tránh vùng người mẫu) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 571"
          preserveAspectRatio="none"
          fill="none"
          className="pointer-events-none absolute inset-0 hidden size-full text-white lg:block"
        >
          <g stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" opacity="0.85">
            <path d="M-10 215 C 70 205, 20 420, 85 425 S 290 300, 410 330 S 505 410, 520 455" />
            <path d="M820 560 C 870 500, 960 520, 1010 505 S 1130 430, 1210 440" />
          </g>
        </svg>

        {/* Khối chữ */}
        <div className="hero-rise container-page absolute inset-x-0 bottom-0 pb-10 sm:pb-12 lg:inset-x-auto lg:bottom-auto lg:left-[30.5%] lg:top-[calc(var(--header-h)+6%)] lg:w-[calc(16*var(--hu))] lg:p-0">
          <h1 id="hero-title" className="relative">
            <span className="block text-[3.75rem] font-semibold uppercase leading-[0.92] tracking-[0.01em] text-ink-soft sm:text-[4.5rem] lg:text-[calc(4.2*var(--hu))]">
              Lady
              <br />
              Grace
            </span>
            <span className="relative -mt-1.5 ml-14 block whitespace-nowrap font-serif text-[1.75rem] italic leading-none text-rose sm:ml-20 sm:text-[2.125rem] lg:-mt-[calc(0.9*var(--hu))] lg:ml-[calc(0.6*var(--hu))] lg:text-[calc(2.05*var(--hu))]">
              – The Festival Season
            </span>
          </h1>

          <p className="mt-5 whitespace-nowrap text-base font-medium uppercase tracking-[0.24em] text-ink-soft lg:mt-[calc(1.6*var(--hu))] lg:text-[calc(1.2*var(--hu))] lg:tracking-[0.2em]">
            {collection?.subtitle}
          </p>

          <p className="mt-2 max-w-[16rem] text-xs leading-relaxed text-ink-soft lg:mt-[calc(1*var(--hu))] lg:max-w-[calc(12*var(--hu))] lg:text-[max(0.6875rem,calc(0.72*var(--hu)))]">
            {store.tagline}
          </p>

          <Link
            href={collectionHref}
            className="mt-6 inline-flex items-center bg-ink-soft px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-ink lg:mt-[calc(1.5*var(--hu))] lg:px-[calc(1.6*var(--hu))] lg:py-[calc(0.75*var(--hu))] lg:text-[max(0.75rem,calc(0.95*var(--hu)))]"
          >
            Xem thêm +
          </Link>
        </div>
      </div>

      {/* ——— Polaroid: hàng dưới banner (mobile) / đặt nghiêng trên banner (desktop) ——— */}
      <div className="grid grid-cols-2 gap-5 px-5 pb-12 pt-8 sm:gap-8 sm:px-10 lg:contents">
        {left && (
          <Polaroid
            product={left}
            delayMs={250}
            sizes="(min-width: 1024px) 21vw, 45vw"
            imageClassName="object-[center_30%]"
            className="-rotate-2 lg:absolute lg:left-[5.4%] lg:top-[calc(var(--header-h)+3%)] lg:w-[calc(22.5*var(--hu))] lg:-rotate-3"
            caption={
              <span className="text-[0.5625rem] font-semibold uppercase leading-relaxed tracking-[0.12em] text-ink lg:text-[max(0.5625rem,calc(0.62*var(--hu)))]">
                {store.tagline}
              </span>
            }
          />
        )}

        {right && (
          <Polaroid
            product={right}
            delayMs={450}
            floatSeconds={7.8}
            sizes="(min-width: 1024px) 21vw, 45vw"
            imageClassName="object-[center_22%]"
            className="mt-6 rotate-2 lg:absolute lg:right-[7%] lg:top-[calc(var(--header-h)+8%)] lg:mt-0 lg:w-[calc(22*var(--hu))] lg:rotate-3"
            caption={
              <>
                <span className="text-xs font-semibold leading-snug text-ink lg:text-[max(0.75rem,calc(1.15*var(--hu)))]">
                  {right.name}
                </span>
                <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-ink lg:text-[max(0.75rem,calc(1.15*var(--hu)))]">
                  Mới
                </span>
              </>
            }
          >
            {/* Chú thích viết tay + mũi tên, chồng góc trên phải như mẫu */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-7 flex flex-col items-end font-serif text-[1.75rem] italic leading-none text-rose lg:-right-[calc(0.5*var(--hu))] lg:top-[6%] lg:text-[calc(2.4*var(--hu))]"
            >
              mới về
              <svg viewBox="0 0 40 30" fill="none" className="mr-[25%] mt-1 w-7 lg:w-[calc(2.2*var(--hu))]">
                <path
                  d="M36 2 C 30 14, 20 22, 4 26 M4 26 l8 -7 M4 26 l10 1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </Polaroid>
        )}
      </div>
    </section>
  )
}
