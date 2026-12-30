import Image from 'next/image'
import Icon from '@/components/ui/Icon'
import { categories } from '@/data/categories'
import { brandStory } from '@/data/store'
import { noWidow } from '@/lib/format'
import PointerParallax from './PointerParallax'

/**
 * Section "Về GOLA" (REQUIREMENTS mục 5, `/#ve-gola`).
 * Trái: lời giới thiệu, ô chọn danh mục, thẻ số liệu, lời mời theo dõi. Phải: người mẫu đứng trước vòng tròn.
 */
export default function AboutSection() {
  return (
    <section
      id="ve-gola"
      aria-labelledby="ve-gola-title"
      className="relative overflow-hidden bg-linear-to-br from-pink via-pink/70 to-blush"
    >
      <div className="container-page grid items-end gap-12 pt-15 md:pt-20 lg:grid-cols-12 lg:gap-8 lg:pt-0">
        <div data-reveal="up" className="lg:col-span-6 lg:py-24 xl:col-span-5">
          <h2
            id="ve-gola-title"
            className="mt-4 text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.01em] text-ink md:text-5xl lg:text-[3.6rem]"
          >
            {noWidow(brandStory.title)}
          </h2>
          <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-ink-soft lg:text-base">
            {noWidow(brandStory.intro)}
          </p>

          {/* Ô chọn danh mục: form GET thuần → /san-pham?danh-muc=…, không cần JS */}
          <form
            action="/san-pham"
            className="mt-8 flex w-full max-w-md items-center gap-2 rounded-full bg-white/45 p-1.5 pl-5 shadow-sm shadow-ink/5 backdrop-blur-sm"
          >
            <label htmlFor="ve-gola-danh-muc" className="sr-only">
              Chọn danh mục
            </label>
            <div className="relative min-w-0 flex-1">
              <select
                id="ve-gola-danh-muc"
                name="danh-muc"
                defaultValue=""
                className="h-11 w-full cursor-pointer appearance-none truncate bg-transparent pr-11 text-sm text-ink outline-none"
              >
                <option value="">Chọn danh mục</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-1 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-ink"
              >
                <Icon name="chevronDown" size={14} />
              </span>
            </div>
            <button
              type="submit"
              className="h-11 shrink-0 rounded-full bg-white px-6 text-sm font-medium text-ink transition-colors duration-300 hover:bg-ink hover:text-white"
            >
              Xem ngay
            </button>
          </form>
        </div>

        {/* Người mẫu đứng trước vòng tròn, chân chạm mép dưới section */}
        <div data-reveal="up" className="relative mx-auto w-full max-w-md self-end lg:col-span-6 lg:max-w-none xl:col-span-7">
          <div aria-hidden="true" className="absolute left-1/2 top-[8%] aspect-square w-[92%] -translate-x-1/2 rounded-full bg-cream/35" />
          <div className="relative mx-auto aspect-[4/5] w-[68%] overflow-hidden rounded-t-full lg:mt-16 lg:w-[56%]">
            {/* Khung đứng yên, ảnh bên trong (phủ rộng hơn khung) dịch nhẹ theo con trỏ */}
            <PointerParallax className="absolute -inset-[8%]">
              <Image
                src={brandStory.portrait.src}
                alt={brandStory.portrait.alt}
                fill
                sizes="(min-width: 1024px) 35vw, 80vw"
                className="object-cover object-[center_20%]"
              />
            </PointerParallax>
          </div>
        </div>
      </div>
    </section>
  )
}
