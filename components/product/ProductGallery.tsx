'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import Icon from '@/components/ui/Icon'
import Lightbox from '@/components/ui/Lightbox'

interface ProductGalleryProps {
  images: string[]
  alt: string
}

/**
 * Ảnh lớn bo góc trượt ngang (vuốt trên mobile, nút trước/sau, vạch chỉ báo)
 * + hàng thumbnail bên dưới. Chạm ảnh để phóng lớn.
 */
export default function ProductGallery({ images, alt }: ProductGalleryProps) {
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [active, setActive] = useState(0)
  // Ảnh có tỉ lệ ngang/vuông (đo khi tải xong) → object-contain
  const [wide, setWide] = useState<Set<string>>(() => new Set())
  const trackRef = useRef<HTMLDivElement>(null)
  const thumbsRef = useRef<HTMLUListElement>(null)
  const slides = images.map((src, i) => ({ src, alt: `${alt} — ảnh ${i + 1}` }))
  const many = images.length > 1

  const go = (i: number) => {
    const track = trackRef.current
    if (!track) return
    const next = (i + images.length) % images.length
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left: next * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' })
  }

  const onScroll = () => {
    const track = trackRef.current
    if (!track) return
    const i = Math.round(track.scrollLeft / track.clientWidth)
    if (i === active) return
    setActive(i)
    // Giữ thumbnail đang chọn trong khung nhìn của hàng thumbnail (không cuộn cả trang)
    const thumbs = thumbsRef.current
    const thumb = thumbs?.children[i] as HTMLElement | undefined
    if (thumbs && thumb) {
      thumbs.scrollTo({ left: thumb.offsetLeft - (thumbs.clientWidth - thumb.clientWidth) / 2, behavior: 'smooth' })
    }
  }

  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl bg-blush">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label={`Ảnh sản phẩm, ${images.length} ảnh`}
        >
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setLightbox(i)}
              aria-label={`Phóng lớn ảnh ${i + 1}`}
              className="group relative aspect-4/5 w-full shrink-0 snap-center overflow-hidden"
            >
              <Image
                src={src}
                alt={`${alt} — ảnh ${i + 1}`}
                fill
                preload={i === 0}
                sizes="(min-width: 1024px) 46vw, 100vw"
                onLoad={(e) => {
                  // Ảnh ngang/vuông: hiện trọn ảnh thay vì cắt hai bên (tránh mất người ở mép)
                  const { naturalWidth: w, naturalHeight: h } = e.currentTarget
                  if (w / h > 0.9) setWide((s) => (s.has(src) ? s : new Set(s).add(src)))
                }}
                className={`transition-transform duration-700 group-hover:scale-[1.02] ${
                  wide.has(src) ? 'object-contain' : 'object-cover object-top'
                }`}
              />
            </button>
          ))}
        </div>

        {many && (
          <>
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Ảnh trước"
              className="absolute left-4 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-ink backdrop-blur-sm transition-colors hover:bg-white"
            >
              <Icon name="arrowLeft" size={18} />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Ảnh sau"
              className="absolute right-4 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-rose"
            >
              <Icon name="arrowRight" size={18} />
            </button>
            <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center gap-1.5" aria-hidden="true">
              {images.map((src, i) => (
                <span
                  key={src}
                  className={`h-0.5 rounded-full transition-all duration-300 ${i === active ? 'w-7 bg-ink' : 'w-4 bg-ink/25'}`}
                />
              ))}
            </div>
            <p className="sr-only" aria-live="polite">
              Ảnh {active + 1} / {images.length}
            </p>
          </>
        )}
      </div>

      {many && (
        <ul
          ref={thumbsRef}
          className="relative mt-4 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] md:gap-4 [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <li key={src} className="w-[22%] shrink-0 sm:w-[18%] lg:w-[22%] xl:w-[19%]">
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Xem ảnh ${i + 1}`}
                aria-current={i === active ? 'true' : undefined}
                className={`relative block aspect-square w-full overflow-hidden rounded-2xl border-2 bg-blush transition ${
                  i === active ? 'border-ink/70' : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <Image src={src} alt="" fill sizes="(min-width: 1024px) 10vw, 22vw" className="object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox slides={slides} index={lightbox} onChange={setLightbox} />
    </div>
  )
}
