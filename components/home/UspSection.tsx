import Image from 'next/image'
import Icon from '@/components/ui/Icon'
import { lookbookItems } from '@/data/lookbook'
import { customerPraises, store } from '@/data/store'
import { noWidow } from '@/lib/format'
import PointerParallax from './PointerParallax'

/** Cụm ảnh bên phải: ảnh lớn + 2 ảnh nhỏ chồng lớp (lấy từ lookbook) */
const COLLAGE = {
  main: 'lg-12',
  top: 'lg-03',
  bottom: 'lg-01',
} as const

/** "Chất vải mịn…" → "chất vải mịn…" để nối thành một câu */
const lowerFirst = (s: string) => s.charAt(0).toLocaleLowerCase('vi') + s.slice(1)

/* Social proof (REQUIREMENTS 3.5.2): chỉ số liệu thật trong phiếu (335.000 theo dõi, 4,6/5 · 99 đánh giá)
   và 4 ý khách khen — không trích dẫn có tên người.
   Bố cục editorial: chữ + nút bên trái, chữ "GOLA" khổng lồ làm nền, cụm ảnh chồng lớp bên phải.
   Desktop: mọi vị trí tính theo % khung 16:9 và cỡ chữ theo cqw để giữ đúng tỉ lệ ở mọi bề rộng. */
export default function UspSection() {
  const pick = (id: string) => lookbookItems.find((i) => i.id === id)
  const main = pick(COLLAGE.main)
  const top = pick(COLLAGE.top)
  const bottom = pick(COLLAGE.bottom)

  return (
    <section aria-labelledby="usp-title" className="overflow-hidden bg-cream py-15 lg:py-12">
      <div className="container-page relative [container-type:inline-size]">
        {/* ——— Chữ + nút ——— */}
        <div data-reveal="up" className="relative z-30 max-w-md lg:absolute lg:left-[4%] lg:top-[9%] lg:w-[33%] lg:max-w-none">
          <h2 id="usp-title" className="heading-display text-[2.375rem] md:text-5xl lg:text-[3.5rem]">
            {noWidow('Điều khách hay khen')}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft lg:text-[max(0.875rem,1.05cqw)]">
            {noWidow(
              `Từ khoảng ${store.followers} người theo dõi fanpage và ${store.rating.score}/5 trên ${store.rating.count} đánh giá Google, khách hay khen GOLA: ${customerPraises.map((p) => lowerFirst(p.title)).join('; ')}.`,
            )}
          </p>

          <a
            href={store.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex items-center gap-1.5"
          >
            <span className="inline-flex h-11 items-center rounded-full bg-rose px-6 text-sm font-medium text-white transition-colors duration-300 group-hover:bg-ink">
              Xem đánh giá trên Google
            </span>
            <span className="inline-flex size-11 items-center justify-center rounded-full bg-rose text-white transition-[background-color,translate] duration-300 group-hover:translate-x-1 group-hover:bg-ink">
              <Icon name="arrowRight" size={17} />
            </span>
            <span className="sr-only">(mở tab mới)</span>
          </a>
        </div>

        {/* ——— Cụm ảnh + chữ nền. Mobile: khung riêng dưới phần chữ; desktop: static để
               các phần tử bám theo khung 16:9 của container ——— */}
        <div className="relative mt-12 aspect-[1/1.1] sm:aspect-[16/11] lg:static lg:mt-0 lg:block lg:aspect-[3/2] xl:aspect-[2/1]">
          <div className="lg:absolute lg:inset-0" aria-hidden="true">
            {/* Chữ GOLA khổng lồ — trang trí */}
            <span className="absolute bottom-[3%] left-0 select-none font-sans text-[31cqw] font-semibold leading-[0.78] tracking-[-0.04em] text-pink sm:text-[26cqw] lg:bottom-[9%] lg:left-[1%] lg:text-[21cqw]">
              GOLA
            </span>

            {/* Dải lụa trang trí, nổi nhẹ (dùng chung nhịp hero-float, tắt khi giảm chuyển động) */}
            <svg
              viewBox="0 0 120 110"
              fill="none"
              className="hero-float absolute left-[2%] top-[2%] w-[24%] [--float-dur:8s] sm:w-[16%] lg:left-[52%] lg:top-[4%] lg:w-[11%]"
            >
              <path
                d="M24 16c18-10 40 2 34 22-5 16-30 18-30 36 0 18 26 26 44 14 14-9 16-28 34-30"
                stroke="var(--color-pink)"
                strokeWidth="15"
                strokeLinecap="round"
              />
              <path
                d="M27 14c16-6 33 3 29 19M30 75c2 12 20 17 34 10"
                stroke="var(--color-cream)"
                strokeOpacity="0.85"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {main && (
            <div className="absolute right-[4%] top-[8%] z-10 aspect-4/5 w-[62%] overflow-hidden shadow-xl shadow-ink/10 sm:right-[8%] sm:w-[40%] lg:left-[64%] lg:right-auto lg:top-[27%] lg:aspect-square lg:w-[30%]">
              {/* Khung đứng yên, ảnh bên trong dịch nhẹ theo con trỏ */}
              <PointerParallax className="absolute -inset-[8%]">
                <Image src={main.src} alt={main.alt} fill sizes="(min-width: 1024px) 35vw, 72vw" className="object-cover object-[center_35%]" />
              </PointerParallax>
            </div>
          )}
          {/* 2 ảnh nhỏ nổi bồng bềnh (hero-float), chu kỳ lệch nhau cho tự nhiên */}
          {top && (
            <div className="hero-float absolute right-0 top-0 z-20 aspect-square w-[30%] overflow-hidden shadow-lg shadow-ink/10 [--float-dur:7s] sm:w-[20%] lg:left-[79%] lg:right-auto lg:top-[6%] lg:w-[12.5%]">
              <Image src={top.src} alt={top.alt} fill sizes="(min-width: 1024px) 13vw, 30vw" className="object-cover object-[center_15%]" />
            </div>
          )}
          {bottom && (
            <div className="hero-float absolute bottom-[6%] left-[22%] z-20 aspect-[4/5] w-[28%] overflow-hidden shadow-lg shadow-ink/15 [--float-delay:-3.2s] [--float-dur:8.5s] sm:left-[42%] sm:w-[18%] lg:bottom-[5%] lg:left-[58.5%] lg:w-[12.5%]">
              <Image src={bottom.src} alt={bottom.alt} fill sizes="(min-width: 1024px) 13vw, 28vw" className="object-cover object-[center_20%]" />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
