'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import Icon from '@/components/ui/Icon'
import Lightbox from '@/components/ui/Lightbox'

interface ProductGalleryProps {
  images: string[]
  alt: string
}

/** Desktop: ảnh xếp dọc + thumbnail dính; mobile: trượt ngang có chấm. Chạm để phóng lớn. */
export default function ProductGallery({ images, alt }: ProductGalleryProps) {
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [active, setActive] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const slides = images.map((src, i) => ({ src, alt: `${alt} — ảnh ${i + 1}` }))

  const scrollTo = (i: number) => {
    const el = document.getElementById(`gallery-img-${i}`)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="lg:grid lg:grid-cols-[4.5rem_1fr] lg:gap-5 xl:grid-cols-[5.5rem_1fr]">
      {/* Thumbnail desktop */}
      <div className="hidden lg:block">
        <ul className="sticky top-[calc(var(--header-h)+1.5rem)] flex flex-col gap-3">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => scrollTo(i)}
                aria-label={`Xem ảnh ${i + 1}`}
                className="relative block aspect-4/5 w-full overflow-hidden rounded-[2px] bg-blush opacity-70 ring-ink transition hover:opacity-100 focus-visible:opacity-100"
              >
                <Image src={src} alt="" fill sizes="6rem" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile: trượt ngang / Desktop: xếp dọc */}
      <div>
        <div
          ref={trackRef}
          onScroll={(e) => {
            const el = e.currentTarget
            setActive(Math.round(el.scrollLeft / el.clientWidth))
          }}
          className="-mx-5 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] md:-mx-10 lg:mx-0 lg:flex-col lg:gap-5 lg:overflow-visible"
        >
          {images.map((src, i) => (
            <button
              key={src}
              id={`gallery-img-${i}`}
              type="button"
              onClick={() => setLightbox(i)}
              aria-label={`Phóng lớn ảnh ${i + 1}`}
              className="group relative aspect-4/5 w-full shrink-0 snap-center scroll-mt-[calc(var(--header-h)+1.5rem)] overflow-hidden bg-blush lg:rounded-[3px]"
            >
              <Image
                src={src}
                alt={`${alt} — ảnh ${i + 1}`}
                fill
                preload={i === 0}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-4 right-4 hidden size-10 items-center justify-center rounded-full bg-white/85 text-ink opacity-0 transition-opacity group-hover:opacity-100 lg:inline-flex">
                <Icon name="expand" size={18} />
              </span>
            </button>
          ))}
        </div>
        {images.length > 1 && (
          <div className="mt-4 flex justify-center gap-2 lg:hidden" aria-hidden>
            {images.map((src, i) => (
              <span key={src} className={`h-1 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-ink' : 'w-1.5 bg-ink/25'}`} />
            ))}
          </div>
        )}
      </div>

      <Lightbox slides={slides} index={lightbox} onChange={setLightbox} />
    </div>
  )
}
