'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import Icon from './Icon'

export interface LightboxSlide {
  src: string
  alt: string
  cta?: { label: string; href: string }
}

interface LightboxProps {
  slides: LightboxSlide[]
  index: number | null
  onChange: (index: number | null) => void
}

/** F-07: xem ảnh lớn — trước/sau (phím ← →), đóng bằng Esc, vuốt trên mobile. */
export default function Lightbox({ slides, index, onChange }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const open = index !== null
  const count = slides.length

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return
      onChange((index + dir + count) % count)
    },
    [index, count, onChange],
  )

  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null)
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      prevFocus?.focus()
    }
  }, [open, go, onChange])

  if (!open || typeof document === 'undefined') return null
  const slide = slides[index]

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Xem ảnh ${index + 1} trên ${count}`}
      className="fixed inset-0 z-100 flex flex-col bg-ink/95 text-white"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 md:px-8 md:py-5">
        <p className="text-xs tracking-[0.2em] text-white/70">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={() => onChange(null)}
          aria-label="Đóng (Esc)"
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-ink"
        >
          <Icon name="close" size={20} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
        <div key={slide.src} className="lightbox-fade relative h-full w-full">
          <Image src={slide.src} alt={slide.alt} fill sizes="100vw" className="object-contain" />
        </div>
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Ảnh trước"
              className="absolute left-2 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 backdrop-blur transition-colors hover:bg-white hover:text-ink md:left-8 md:size-13"
            >
              <Icon name="arrowLeft" size={20} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Ảnh sau"
              className="absolute right-2 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 backdrop-blur transition-colors hover:bg-white hover:text-ink md:right-8 md:size-13"
            >
              <Icon name="arrowRight" size={20} />
            </button>
          </>
        )}
      </div>

      <div className="flex min-h-20 flex-col items-center justify-center gap-3 px-4 py-4 text-center md:min-h-24 md:flex-row md:gap-6">
        <p className="max-w-xl text-sm text-white/75">{slide.alt}</p>
        {slide.cta && (
          <Link href={slide.cta.href} onClick={() => onChange(null)} className="btn border-white bg-white text-ink hover:bg-transparent hover:text-white">
            {slide.cta.label}
          </Link>
        )}
      </div>
    </div>,
    document.body,
  )
}
