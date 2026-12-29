import Image from 'next/image'
import Link from 'next/link'
import { getCollection } from '@/data/collections'
import { store } from '@/data/store'

const HERO_MAIN = '/images/products/dam-tre-vai-do-ruou-vang/01.jpg'
const HERO_SECOND = '/images/products/dam-lua-den-dang-dai/01.jpg'

export default function HomeHero() {
  const collection = getCollection('lady-grace-the-festival-season')
  const collectionHref = collection ? `/bo-suu-tap/${collection.slug}` : '/bo-suu-tap'

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate h-[calc(100svh-var(--header-h))] min-h-[36rem] overflow-hidden bg-blush"
    >
      {/* Ảnh chính: tràn nền trên mobile/tablet, khung dọc bên phải trên desktop */}
      <div className="hero-unveil absolute inset-0 -z-10 overflow-hidden lg:inset-auto lg:bottom-8 lg:right-10 lg:top-8 lg:z-0 lg:w-[32vw] lg:rounded-[3px] xl:bottom-10 xl:right-16 xl:top-10">
        <Image
          src={HERO_MAIN}
          alt="Người mẫu mặc đầm trễ vai đỏ rượu vang của BST Lady Grace"
          fill
          preload
          sizes="(min-width: 1024px) 32vw, 100vw"
          className="object-cover object-[center_18%] lg:object-[center_25%]"
        />
        <div className="absolute inset-x-0 bottom-0 h-[62%] bg-linear-to-t from-blush from-38% via-blush/80 to-transparent lg:hidden" />
      </div>

      {/* Ảnh phụ (desktop) — cặp ảnh kiểu trang lookbook */}
      <div
        className="hero-unveil absolute bottom-8 right-[calc(2.5rem+32vw+1rem)] hidden h-[58%] w-[17vw] overflow-hidden rounded-[3px] lg:block xl:bottom-10 xl:right-[calc(4rem+32vw+1rem)]"
        style={{ ['--d' as string]: '300ms' }}
      >
        <Image
          src={HERO_SECOND}
          alt="Người mẫu mặc đầm lụa đen dáng dài ngồi trên ghế sắt"
          fill
          sizes="17vw"
          className="object-cover object-[center_30%]"
        />
      </div>

      <div className="container-page relative grid h-full lg:grid-cols-12 lg:gap-10">
        <div className="hero-rise relative flex h-full min-w-0 flex-col justify-end pb-22 sm:pb-24 md:max-w-xl lg:col-span-5 lg:max-w-none lg:justify-center lg:pb-0">
          <p className="text-sm text-ink/80">{collection?.subtitle ?? 'Bộ sưu tập mới'}</p>

          <h1 id="hero-title" className="mt-3 lg:mt-5">
            <span className="block font-serif text-[4.75rem] font-medium italic leading-[0.86] tracking-[-0.03em] sm:text-[6.5rem] lg:text-[clamp(6rem,9.4vw,11rem)]">
              Lady Grace
            </span>
            <span className="mt-4 block text-[0.8125rem] font-medium uppercase tracking-[0.3em] sm:text-sm lg:mt-6 lg:text-lg">
              – The Festival Season
            </span>
          </h1>

          <p className="mt-5 max-w-[19rem] font-serif text-[1.375rem] italic leading-snug text-ink/85 sm:max-w-sm lg:mt-8 lg:max-w-md lg:text-[1.75rem]">
            “{store.tagline}”
          </p>

          <div className="mt-7 flex w-full gap-3 sm:w-auto lg:mt-10">
            <Link href={collectionHref} className="btn btn-primary flex-1 sm:flex-none">
              Khám phá BST
            </Link>
            <Link href="/lookbook" className="btn btn-outline flex-1 bg-cream/60 sm:flex-none lg:bg-transparent">
              Xem Lookbook
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
