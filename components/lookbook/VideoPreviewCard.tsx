'use client'

import { useEffect, useRef, useState } from 'react'
import type { LookbookVideo } from '@/types'

/** Thời lượng xem trước khi rê chuột (F-07) */
const PREVIEW_MS = 5000

/**
 * Thẻ video lookbook: rê chuột vào → phát không tiếng ~5 giây rồi dừng, trở lại ảnh bìa.
 * Chỉ chạy trên thiết bị có chuột, không chạy khi prefers-reduced-motion,
 * và tắt hẳn khi khách đã tự bấm phát video này.
 */
export default function VideoPreviewCard({ video }: { video: LookbookVideo }) {
  const ref = useRef<HTMLVideoElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const previewing = useRef(false)
  const engaged = useRef(false)
  const [active, setActive] = useState(false)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const canPreview = () =>
    !engaged.current &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function stop() {
    window.clearTimeout(timer.current)
    const v = ref.current
    if (!previewing.current || !v) return
    previewing.current = false
    setActive(false)
    v.pause()
    v.load() // về lại ảnh bìa
  }

  function start() {
    const v = ref.current
    if (!v || previewing.current || !v.paused || !canPreview()) return
    previewing.current = true
    v.muted = true
    v.currentTime = 0
    setActive(true)
    v.play().catch(() => {
      previewing.current = false
      setActive(false)
    })
    timer.current = window.setTimeout(stop, PREVIEW_MS)
  }

  // Khách tự bấm vào video (kể cả khi đang xem trước) → thôi xem trước, để trình phát gốc làm việc
  function engage() {
    engaged.current = true
    if (!previewing.current) return
    window.clearTimeout(timer.current)
    previewing.current = false
    setActive(false)
  }

  return (
    <figure>
      <div
        className="relative overflow-hidden rounded-[4px] bg-ink"
        onPointerEnter={start}
        onPointerLeave={stop}
      >
        <video
          ref={ref}
          className="aspect-9/16 w-full object-cover"
          src={video.src}
          poster={video.poster}
          controls
          muted
          playsInline
          preload="none"
          aria-label={video.title}
          onPointerDown={engage}
          onKeyDown={engage}
          onPlay={() => {
            if (!previewing.current) engaged.current = true
          }}
        />
        {active && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-white/25">
            <span className="preview-bar block h-full origin-left bg-pink" />
          </span>
        )}
      </div>
      <figcaption className="mt-3 font-serif text-xl">{video.title}</figcaption>
    </figure>
  )
}
