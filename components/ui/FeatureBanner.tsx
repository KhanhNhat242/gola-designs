import Image from 'next/image'
import { Breadcrumbs, type Crumb } from './PageHeader'

interface FeatureBannerProps {
  /** Dòng 1 là thẻ h1; dòng 2 (nếu có) là phần nối tiếp của tiêu đề */
  title: string
  titleLine2?: string
  tags?: string[]
  subtitle?: string
  crumbs: Crumb[]
  image: { src: string; alt: string; position?: string }
}

/**
 * Banner nền một màu: nhãn nhỏ nền đen + tiêu đề chữ hoa mảnh 2 dòng bên trái,
 * ảnh người mẫu bên phải hoà vào nền bằng mask.
 * Chiều cao cố định theo breakpoint (256 / 302 / 337px).
 */
export default function FeatureBanner({ title, titleLine2, tags, subtitle, crumbs, image }: FeatureBannerProps) {
  return (
    <section className="relative isolate h-64 overflow-hidden border-b border-line bg-pink md:h-[18.875rem] lg:h-[21.0625rem]">
      <div className="absolute inset-y-0 right-0 -z-10 w-[44%] [mask-image:linear-gradient(to_right,transparent,black_40%)] md:w-[50%] lg:w-[46%]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload
          sizes="(min-width: 1024px) 46vw, 50vw"
          className={`object-cover ${image.position ?? 'object-top'}`}
        />
      </div>

      <div className="container-page flex h-full flex-col justify-center">
        <Breadcrumbs items={crumbs} className="mb-4 lg:mb-6" />
        {tags && tags.length > 0 && (
          <ul className="hero-rise mb-3 flex max-w-[58%] flex-wrap gap-1.5 md:max-w-[55%] lg:mb-4">
            {tags.map((t) => (
              <li key={t} className="bg-ink px-2.5 py-1 text-[0.625rem] font-medium uppercase tracking-[0.08em] text-white lg:text-[0.6875rem]">
                {t}
              </li>
            ))}
          </ul>
        )}
        <h1
          className="hero-rise max-w-[60%] font-sans text-[2.25rem] font-extralight uppercase leading-[1.02] tracking-[-0.01em] text-ink md:max-w-[55%] md:text-6xl lg:text-[4.75rem]"
          style={{ ['--d' as string]: '100ms' }}
        >
          {title}
          {titleLine2 && (
            <>
              <br />
              <span className="text-ink-soft">{titleLine2}</span>
            </>
          )}
        </h1>
        {subtitle && (
          <p className="hero-rise mt-3 max-w-[58%] text-xs leading-relaxed text-ink-soft md:text-sm lg:mt-5" style={{ ['--d' as string]: '200ms' }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
