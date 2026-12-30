import Image from 'next/image'
import { Breadcrumbs, type Crumb } from './PageHeader'

interface BannerImage {
  src: string
  alt: string
  /** Lớp object-position của Tailwind, ví dụ `object-[center_15%]` */
  position?: string
}

interface PageBannerProps {
  title: string
  /** Nhãn nhỏ trong ngoặc, góc trên trái tiêu đề */
  eyebrow?: string
  /** Nhãn nhỏ trong ngoặc, góc trên phải tiêu đề (ví dụ số mẫu) */
  meta?: string
  tagline?: string
  crumbs: Crumb[]
  /** Trái: ảnh cận nửa người, cắt mép khung · Phải: ảnh toàn thân */
  images: { left: BannerImage; right: BannerImage }
}

/* Hai ảnh hoà vào nền bằng mask, không cần lớp phủ màu */
const FADE_TO_RIGHT = '[mask-image:linear-gradient(to_right,black_55%,transparent)]'
const FADE_TO_LEFT = '[mask-image:linear-gradient(to_left,black_55%,transparent)]'

/**
 * Đầu trang dạng banner lookbook: thẻ bo góc, người mẫu cận cảnh bên trái, toàn thân bên phải,
 * tiêu đề chữ hoa mảnh ở giữa kèm hai nhãn trong ngoặc và tagline.
 */
export default function PageBanner({ title, eyebrow, meta, tagline, crumbs, images }: PageBannerProps) {
  const { left, right } = images
  return (
    <section className="container-page pt-4 lg:pt-6">
      <div className="relative isolate flex min-h-52 overflow-hidden rounded-3xl bg-pink md:min-h-60 lg:min-h-74">
        {/* Trái: cận nửa người — ẩn trên mobile để chừa chỗ cho chữ */}
        <div className={`absolute inset-y-0 left-0 -z-10 hidden w-[36%] md:block ${FADE_TO_RIGHT}`}>
          <Image
            src={left.src}
            alt={left.alt}
            fill
            preload
            sizes="(min-width: 768px) 36vw, 0px"
            className={`scale-[1.35] origin-top object-cover ${left.position ?? 'object-top'}`}
          />
        </div>

        {/* Phải: toàn thân */}
        <div className={`absolute inset-y-0 right-0 -z-10 w-[42%] md:w-[28%] ${FADE_TO_LEFT}`}>
          <Image
            src={right.src}
            alt={right.alt}
            fill
            preload
            sizes="(min-width: 768px) 28vw, 42vw"
            className={`object-cover ${right.position ?? 'object-top'}`}
          />
        </div>

        {/* Chữ: mobile canh trái, từ md canh giữa giữa hai ảnh */}
        <div className="relative flex w-[62%] flex-col justify-center px-5 py-8 md:mx-auto md:w-auto md:items-center md:px-0 md:text-center">
          <div className="hero-rise relative">
            {(eyebrow || meta) && (
              <p className="mb-2 flex justify-between gap-6 text-[0.6875rem] font-medium tracking-[0.08em] text-ink-soft lg:mb-3 lg:text-xs">
                {eyebrow && <span>({eyebrow})</span>}
                {meta && <span>({meta})</span>}
              </p>
            )}
            <h1 className="whitespace-nowrap font-sans text-[2rem] font-light uppercase leading-none tracking-[-0.01em] text-ink md:text-6xl lg:text-[5.5rem]">
              {title}
            </h1>
          </div>
          {tagline && (
            <p className="hero-rise mt-3 max-w-xs text-xs leading-relaxed text-ink-soft lg:mt-4 lg:text-sm" style={{ ['--d' as string]: '100ms' }}>
              {tagline}
            </p>
          )}
          <Breadcrumbs items={crumbs} className="hero-rise mt-4 lg:mt-6" />
        </div>
      </div>
    </section>
  )
}
