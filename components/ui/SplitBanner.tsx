import Image from 'next/image'
import { noWidow } from '@/lib/format'
import { Breadcrumbs, type Crumb } from './PageHeader'

interface BannerImage {
  src: string
  alt: string
  /** Lớp object-position của Tailwind */
  position?: string
}

interface SplitBannerProps {
  title: string
  description?: string
  crumbs: Crumb[]
  /** Hai ảnh dọc, khung ngang nên tự cắt cận nửa người */
  images: { left: BannerImage; right: BannerImage }
}

/**
 * Banner chia đôi tràn khung: hai ảnh người mẫu cạnh nhau, tiêu đề chữ hoa lớn ở giữa,
 * mô tả ngắn. Dải kem mờ giữa banner giữ chữ đen đạt tương phản AA.
 * Chiều cao cố định theo breakpoint (256 / 278 / 337px).
 */
export default function SplitBanner({ title, description, crumbs, images }: SplitBannerProps) {
  const { left, right } = images
  return (
    <section className="relative isolate h-64 overflow-hidden border-b border-line bg-blush md:h-[17.375rem] lg:h-[21.0625rem]">
      <div className="absolute inset-0 -z-10 grid grid-cols-2">
        <div className="relative overflow-hidden">
          <Image
            src={left.src}
            alt={left.alt}
            fill
            preload
            sizes="50vw"
            className={`object-cover ${left.position ?? 'object-top'}`}
          />
        </div>
        <div className="relative overflow-hidden">
          <Image
            src={right.src}
            alt={right.alt}
            fill
            preload
            sizes="50vw"
            className={`object-cover ${right.position ?? 'object-top'}`}
          />
        </div>
      </div>
      {/* Dải kem mờ ở giữa: mobile phủ đều, desktop đậm ở giữa và nhạt dần ra hai bên */}
      <div className="absolute inset-0 -z-10 bg-cream/70 md:bg-transparent md:bg-linear-to-r md:from-cream/10 md:via-cream/75 md:to-cream/10" />

      <Breadcrumbs items={crumbs} className="container-page absolute inset-x-0 top-4 lg:top-6" />

      <div className="container-page flex h-full flex-col items-center justify-center text-center">
        <h1 className="hero-rise font-sans text-[2.25rem] font-light uppercase leading-none tracking-[-0.01em] text-ink md:text-6xl lg:text-[5rem]">
          {title}
        </h1>
        {description && (
          <p
            className="hero-rise mt-3 max-w-md text-xs leading-relaxed text-ink-soft lg:mt-4 lg:text-sm"
            style={{ ['--d' as string]: '100ms' }}
          >
            {noWidow(description)}
          </p>
        )}
      </div>
    </section>
  )
}
